"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useRegattaMotion } from "@/components/MotionProvider";

const SIM_RES = 128;

const QUAD_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

// Exact jquery.ripples raised-cosine drop impulse (aspect-corrected for circular rings)
const DROP_FRAGMENT = `
  precision highp float;
  const float PI = 3.141592653589793;
  uniform sampler2D uTexture;
  uniform vec2 uCenter;
  uniform float uRadius;
  uniform float uStrength;
  uniform float uAspect;
  varying vec2 vUv;

  void main() {
    vec4 info = texture2D(uTexture, vUv);
    vec2 diff = uCenter - vUv;
    diff.x *= uAspect;
    float drop = max(0.0, 1.0 - length(diff) / max(uRadius, 0.0001));
    drop = 0.5 - cos(drop * PI) * 0.5;
    info.r += drop * uStrength;
    gl_FragColor = info;
  }
`;

// Exact jquery.ripples 2D wave equation step
const UPDATE_FRAGMENT = `
  precision highp float;
  uniform sampler2D uTexture;
  uniform vec2 uDelta;
  uniform float uDamping;
  varying vec2 vUv;

  void main() {
    vec4 info = texture2D(uTexture, vUv);
    vec2 dx = vec2(uDelta.x, 0.0);
    vec2 dy = vec2(0.0, uDelta.y);

    float average = (
      texture2D(uTexture, vUv - dx).r +
      texture2D(uTexture, vUv - dy).r +
      texture2D(uTexture, vUv + dx).r +
      texture2D(uTexture, vUv + dy).r
    ) * 0.25;

    info.g += (average - info.r) * 2.0;
    info.g *= uDamping;
    info.r += info.g;

    gl_FragColor = info;
  }
`;

// Surface normal calculation stored in .ba channels
const NORMAL_FRAGMENT = `
  precision highp float;
  uniform sampler2D uTexture;
  uniform vec2 uDelta;
  uniform float uAspect;
  varying vec2 vUv;

  void main() {
    vec4 info = texture2D(uTexture, vUv);
    vec3 dx = vec3(uDelta.x * uAspect, texture2D(uTexture, vec2(vUv.x + uDelta.x, vUv.y)).r - info.r, 0.0);
    vec3 dy = vec3(0.0, texture2D(uTexture, vec2(vUv.x, vUv.y + uDelta.y)).r - info.r, uDelta.y);
    info.ba = normalize(cross(dy, dx)).xz;
    gl_FragColor = info;
  }
`;

// Refracted nocturnal river surface + specular brass highlights
const RENDER_FRAGMENT = `
  precision highp float;
  uniform sampler2D uSim;
  uniform sampler2D uBg;
  uniform vec2 uResolution;
  uniform vec2 uImageSize;
  uniform float uPerturbance;
  uniform float uHasImage;
  varying vec2 vUv;

  vec2 coverUv(vec2 uv, vec2 res, vec2 img) {
    float screenAspect = res.x / max(res.y, 1.0);
    float imgAspect = img.x / max(img.y, 1.0);
    vec2 scale = vec2(1.0);
    if (screenAspect > imgAspect) {
      scale.y = imgAspect / screenAspect;
    } else {
      scale.x = screenAspect / imgAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    vec4 info = texture2D(uSim, vUv);
    vec2 offset = info.ba * uPerturbance;

    vec2 bgUv = clamp(coverUv(vUv, uResolution, uImageSize) + offset, 0.002, 0.998);
    vec3 photo = uHasImage > 0.5
      ? texture2D(uBg, bgUv).rgb * 0.36
      : vec3(0.051, 0.106, 0.133);

    // Nocturnal obsidian-to-Mula Midnight grading matching hero atmosphere
    vec3 obsidian = vec3(0.039, 0.039, 0.039);
    vec3 mula = vec3(0.051, 0.106, 0.133);
    float yGrad = smoothstep(0.0, 0.55, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
    vec3 base = mix(obsidian, mix(mula, photo, 0.85), 0.72 + 0.28 * yGrad);

    // Horizontal & vertical obsidian vignette
    float edgeX = smoothstep(0.0, 0.35, vUv.x) * (1.0 - smoothstep(0.65, 1.0, vUv.x));
    float edgeY = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.75, 1.0, vUv.y));
    base = mix(obsidian * 0.92, base, 0.42 + 0.58 * edgeX * edgeY);

    // Directional brass & ember specular reflection on wave crests
    vec3 normal = normalize(vec3(info.b, 0.45, info.a));
    vec3 lightDir = normalize(vec3(0.35, 0.75, 0.55));
    float spec = pow(max(0.0, dot(normal, lightDir)), 14.0);
    vec3 brass = vec3(0.784, 0.631, 0.353);
    vec3 ember = vec3(0.851, 0.306, 0.157);

    float waveSlope = length(info.ba);
    vec3 col = base + brass * spec * (0.28 + waveSlope * 0.6) + ember * spec * 0.06;

    gl_FragColor = vec4(col, 0.92);
  }
`;

export default function WaterSurfaceCanvas() {
  const { reducedMotion } = useRegattaMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setFallback(true);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      setFallback(true);
      return;
    }

    const gl = renderer.getContext();
    const supportsFloat =
      Boolean(gl.getExtension("EXT_color_buffer_float")) ||
      Boolean(gl.getExtension("EXT_color_buffer_half_float")) ||
      Boolean(gl.getExtension("OES_texture_half_float"));

    if (!supportsFloat) {
      renderer.dispose();
      setFallback(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const rtOptions: THREE.RenderTargetOptions = {
      type: THREE.HalfFloatType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
    };

    const getSimDimensions = (w: number, h: number) => {
      const aspect = Math.max(0.25, w / Math.max(h, 1));
      if (aspect >= 1) {
        return {
          simW: Math.min(256, Math.max(SIM_RES, Math.round(SIM_RES * aspect))),
          simH: SIM_RES,
          aspect,
        };
      }
      return {
        simW: SIM_RES,
        simH: Math.min(288, Math.max(SIM_RES, Math.round(SIM_RES / aspect))),
        aspect,
      };
    };

    let { simW, simH, aspect: currentAspect } = getSimDimensions(
      container.clientWidth,
      container.clientHeight
    );

    let rtA = new THREE.WebGLRenderTarget(simW, simH, rtOptions);
    let rtB = new THREE.WebGLRenderTarget(simW, simH, rtOptions);

    // Verify FBO completeness so unsupported drivers fall back cleanly
    renderer.setRenderTarget(rtA);
    renderer.clearColor();
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
      rtA.dispose();
      rtB.dispose();
      renderer.setRenderTarget(null);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      setFallback(true);
      return;
    }

    const simScene = new THREE.Scene();
    const simCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quadGeo = new THREE.PlaneGeometry(2, 2);

    const dropUniforms = {
      uTexture: { value: rtA.texture },
      uCenter: { value: new THREE.Vector2(0.5, 0.5) },
      uRadius: { value: 0.045 },
      uStrength: { value: 0.05 },
      uAspect: { value: currentAspect },
    };
    const dropMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX,
      fragmentShader: DROP_FRAGMENT,
      uniforms: dropUniforms,
    });

    const updateUniforms = {
      uTexture: { value: rtA.texture },
      uDelta: { value: new THREE.Vector2(1 / simW, 1 / simH) },
      uDamping: { value: 0.985 },
    };
    const updateMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX,
      fragmentShader: UPDATE_FRAGMENT,
      uniforms: updateUniforms,
    });

    const normalUniforms = {
      uTexture: { value: rtA.texture },
      uDelta: { value: new THREE.Vector2(1 / simW, 1 / simH) },
      uAspect: { value: currentAspect },
    };
    const normalMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX,
      fragmentShader: NORMAL_FRAGMENT,
      uniforms: normalUniforms,
    });

    const simMesh = new THREE.Mesh(quadGeo, updateMat);
    simScene.add(simMesh);

    // Clear initial ping-pong buffers to calm flat surface
    renderer.setRenderTarget(rtA);
    renderer.clearColor();
    renderer.setRenderTarget(rtB);
    renderer.clearColor();
    renderer.setRenderTarget(null);

    const renderUniforms = {
      uSim: { value: rtA.texture },
      uBg: { value: new THREE.Texture() },
      uResolution: {
        value: new THREE.Vector2(container.clientWidth, container.clientHeight),
      },
      uImageSize: { value: new THREE.Vector2(1600, 1066) },
      uPerturbance: { value: 0.032 },
      uHasImage: { value: 0 },
    };

    const renderMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX,
      fragmentShader: RENDER_FRAGMENT,
      uniforms: renderUniforms,
      transparent: true,
    });

    const renderScene = new THREE.Scene();
    const renderMesh = new THREE.Mesh(quadGeo, renderMat);
    renderScene.add(renderMesh);

    // Load hero river texture for physical water refraction
    const texLoader = new THREE.TextureLoader();
    texLoader.load("/events/mashaal.jpg", (tex) => {
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      renderUniforms.uBg.value = tex;
      if (tex.image) {
        renderUniforms.uImageSize.value.set(
          tex.image.width || 1600,
          tex.image.height || 1066
        );
      }
      renderUniforms.uHasImage.value = 1;
      if (renderer) {
        renderer.setRenderTarget(null);
        renderer.render(renderScene, simCam);
      }
    });

    const swapTargets = () => {
      const tmp = rtA;
      rtA = rtB;
      rtB = tmp;
    };

    const dropAt = (u: number, v: number, radius: number, strength: number) => {
      if (!renderer) return;
      simMesh.material = dropMat;
      dropUniforms.uTexture.value = rtA.texture;
      dropUniforms.uCenter.value.set(u, v);
      dropUniforms.uRadius.value = radius;
      dropUniforms.uStrength.value = strength;
      renderer.setRenderTarget(rtB);
      renderer.render(simScene, simCam);
      swapTargets();
    };

    const stepSimulation = () => {
      if (!renderer) return;
      simMesh.material = updateMat;
      updateUniforms.uTexture.value = rtA.texture;
      renderer.setRenderTarget(rtB);
      renderer.render(simScene, simCam);
      swapTargets();

      simMesh.material = normalMat;
      normalUniforms.uTexture.value = rtA.texture;
      renderer.setRenderTarget(rtB);
      renderer.render(simScene, simCam);
      swapTargets();
    };

    let isPlaying = false;
    let rafId = 0;
    let lastMoveTime = 0;
    let lastMoveDropTime = 0;
    let hasPrev = false;
    let prevU = 0;
    let prevV = 0;
    let inView = true;

    const renderFrame = () => {
      if (!renderer) return;
      renderUniforms.uSim.value = rtA.texture;
      renderer.setRenderTarget(null);
      renderer.render(renderScene, simCam);
    };

    // Initial calm frame (starts paused like the reference script)
    renderFrame();

    const loop = (now: number) => {
      if (!isPlaying || !inView) {
        rafId = 0;
        return;
      }

      stepSimulation();
      renderFrame();

      // Auto-pause ~2.2s after pointer stops moving so settled water consumes 0 GPU
      if (now - lastMoveTime > 2200) {
        isPlaying = false;
        rafId = 0;
        return;
      }

      rafId = requestAnimationFrame(loop);
    };

    const wakeSimulation = () => {
      lastMoveTime = performance.now();
      if (!isPlaying) {
        isPlaying = true;
        if (!rafId) {
          rafId = requestAnimationFrame(loop);
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        hasPrev = false;
        return;
      }

      const u = (e.clientX - rect.left) / rect.width;
      const v = 1.0 - (e.clientY - rect.top) / rect.height;
      const nowMs = performance.now();

      if (!hasPrev) {
        hasPrev = true;
        prevU = u;
        prevV = v;
        lastMoveDropTime = nowMs;
        dropAt(u, v, 0.036, 0.03);
        wakeSimulation();
        return;
      }

      const dist = Math.hypot(u - prevU, v - prevV);
      if (dist < 0.034 || nowMs - lastMoveDropTime < 95) return;

      prevU = u;
      prevV = v;
      lastMoveDropTime = nowMs;

      const strength = Math.min(0.048, 0.024 + dist * 0.14);
      const radius = Math.min(0.046, 0.032 + dist * 0.06);
      dropAt(u, v, radius, strength);
      wakeSimulation();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.button !== 2) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        return;
      }

      const u = (e.clientX - rect.left) / rect.width;
      const v = 1.0 - (e.clientY - rect.top) / rect.height;
      dropAt(u, v, 0.058, 0.09);
      wakeSimulation();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    const onResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      renderUniforms.uResolution.value.set(w, h);

      const next = getSimDimensions(w, h);
      if (next.simW !== simW || next.simH !== simH) {
        simW = next.simW;
        simH = next.simH;
        rtA.setSize(simW, simH);
        rtB.setSize(simW, simH);
        renderer.setRenderTarget(rtA);
        renderer.clearColor();
        renderer.setRenderTarget(rtB);
        renderer.clearColor();
      }
      currentAspect = next.aspect;
      dropUniforms.uAspect.value = currentAspect;
      normalUniforms.uAspect.value = currentAspect;
      updateUniforms.uDelta.value.set(1 / simW, 1 / simH);
      normalUniforms.uDelta.value.set(1 / simW, 1 / simH);
      renderFrame();
    };
    window.addEventListener("resize", onResize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && isPlaying && !rafId) {
          rafId = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
      rtA.dispose();
      rtB.dispose();
      quadGeo.dispose();
      dropMat.dispose();
      updateMat.dispose();
      normalMat.dispose();
      renderMat.dispose();
      renderUniforms.uBg.value.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0D1B22]/75 to-[#0A0A0A]"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
