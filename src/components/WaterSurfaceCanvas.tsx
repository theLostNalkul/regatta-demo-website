"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useRegattaMotion } from "@/components/MotionProvider";

const WAKE_COUNT = 16;

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  #define WAKE_COUNT 16

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec4 uWakePos[WAKE_COUNT]; // x, y (aspect-space), birthTime, strength
  uniform vec4 uWakeVel[WAKE_COUNT]; // dirX, dirY, speed, unused
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    // Subtle calm Mula River surface drift
    float n1 = noise(p * 4.2 + vec2(uTime * 0.055, -uTime * 0.035));
    float n2 = noise(p * 8.5 - vec2(uTime * 0.04, uTime * 0.06));
    float ambientWave =
      sin(p.x * 6.5 + uTime * 0.42 + n1 * 2.0) * 0.5 +
      cos(p.y * 9.5 - uTime * 0.32 + n2 * 1.6) * 0.5;

    // Velocity-skewed directional wakes (spawned only on pointer motion)
    float wakeHeight = 0.0;
    for (int i = 0; i < WAKE_COUNT; i++) {
      float birth = uWakePos[i].z;
      float strength = uWakePos[i].w;
      if (strength <= 0.001 || birth < 0.0) continue;

      float age = uTime - birth;
      if (age < 0.0 || age > 2.8) continue;

      vec2 origin = uWakePos[i].xy;
      vec2 dir = uWakeVel[i].xy;
      float speed = uWakeVel[i].z;

      // Advect wake slightly downstream in movement direction while lagging behind cursor
      vec2 d = p - (origin + dir * (age * 0.06 * min(speed, 2.5)));
      vec2 ortho = vec2(-dir.y, dir.x);

      float along = dot(d, dir);
      float perp = dot(d, ortho);

      // Speed-dependent skewness: faster movement elongates wake & narrows V-chevron
      float skew = 1.0 + clamp(speed * 1.35, 0.0, 2.4);
      float skewedAlong = (along - age * 0.05 * min(speed, 2.0)) / skew;

      // Anisotropic wake distance + subtle Kelvin V-wake compression
      float vAngle = mix(1.0, 0.62, clamp(speed * 0.45, 0.0, 0.85));
      float r = length(vec2(skewedAlong, perp / vAngle));

      float front = age * (0.26 + min(speed, 2.2) * 0.09);
      float band = exp(-pow((r - front) * 9.5, 2.0)) + 0.55 * exp(-r * 6.5);
      float phase = sin((r - front) * (24.0 - min(speed, 2.0) * 3.5));

      // Asymmetric directional mask (stronger trailing wake behind motion vector)
      float trailBias = smoothstep(0.28, -0.18, along / (0.18 + front));
      float decay = exp(-age * 1.35) * strength;

      wakeHeight += phase * band * mix(0.45, 1.15, trailBias) * decay;
    }

    wakeHeight = clamp(wakeHeight, -1.2, 1.2);
    float height = ambientWave * 0.16 + n2 * 0.14 + wakeHeight * 0.65;

    // Nocturnal obsidian & Mula midnight palette
    vec3 obsidian = vec3(0.039, 0.039, 0.039);
    vec3 mula = vec3(0.051, 0.106, 0.133);
    vec3 brass = vec3(0.784, 0.631, 0.353);

    vec3 col = mix(obsidian, mula, smoothstep(-0.35, 0.55, uv.y + height * 0.18));

    // Specular oar-brass glint along wake crests & ambient swells
    float crest = smoothstep(0.22, 0.72, height);
    col += brass * crest * (0.10 + abs(wakeHeight) * 0.18);

    // Soft radial vignette
    float vig = smoothstep(1.1, 0.24, length(p));
    col *= mix(0.48, 1.0, vig);

    gl_FragColor = vec4(col, 0.86);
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

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const wakePos = Array.from({ length: WAKE_COUNT }, () => new THREE.Vector4(0, 0, -10, 0));
    const wakeVel = Array.from({ length: WAKE_COUNT }, () => new THREE.Vector4(1, 0, 0, 0));

    const uniforms = {
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(container.clientWidth, container.clientHeight),
      },
      uWakePos: { value: wakePos },
      uWakeVel: { value: wakeVel },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    const clock = new THREE.Clock();
    let wakeCursor = 0;
    let hasPrev = false;
    let prevX = 0;
    let prevY = 0;
    let prevTime = 0;
    let lastEmitTime = -1;
    let smoothVx = 1;
    let smoothVy = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      // Ignore pointer events outside hero bounds
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        hasPrev = false;
        return;
      }

      const aspect = rect.width / rect.height;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * aspect;
      const ny = 1.0 - (e.clientY - rect.top) / rect.height - 0.5;
      const now = clock.getElapsedTime();

      if (!hasPrev) {
        hasPrev = true;
        prevX = nx;
        prevY = ny;
        prevTime = now;
        return;
      }

      const dx = nx - prevX;
      const dy = ny - prevY;
      const dist = Math.hypot(dx, dy);
      const dt = Math.max(now - prevTime, 0.008);
      const speed = dist / dt;

      prevX = nx;
      prevY = ny;
      prevTime = now;

      // Only emit wakes when cursor actually moves (prevents static continuous ripples)
      if (dist < 0.006 || speed < 0.04 || now - lastEmitTime < 0.045) return;

      const invLen = 1 / dist;
      const dirX = dx * invLen;
      const dirY = dy * invLen;
      smoothVx = smoothVx * 0.45 + dirX * 0.55;
      smoothVy = smoothVy * 0.45 + dirY * 0.55;
      const sLen = Math.hypot(smoothVx, smoothVy) || 1;

      const strength = Math.min(1.0, 0.25 + speed * 0.35);
      wakePos[wakeCursor].set(nx, ny, now, strength);
      wakeVel[wakeCursor].set(smoothVx / sLen, smoothVy / sLen, Math.min(speed, 3.0), 0);

      wakeCursor = (wakeCursor + 1) % WAKE_COUNT;
      lastEmitTime = now;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container || !renderer) return;
      renderer.setSize(container.clientWidth, container.clientHeight);
      uniforms.uResolution.value.set(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", onResize);

    let inView = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!inView || !renderer) return;
      uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      quad.geometry.dispose();
      material.dispose();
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
