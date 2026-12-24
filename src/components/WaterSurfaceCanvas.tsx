"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useRegattaMotion } from "@/components/MotionProvider";

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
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
    vec2 m = vec2((uMouse.x - 0.5) * aspect, (1.0 - uMouse.y) - 0.5);

    // Subtle Mula current drift
    float n1 = noise(p * 4.5 + vec2(uTime * 0.08, -uTime * 0.05));
    float n2 = noise(p * 9.0 - vec2(uTime * 0.06, uTime * 0.09));
    float wave = sin(p.x * 8.0 + uTime * 0.55 + n1 * 2.2) * 0.5 +
                 cos(p.y * 12.0 - uTime * 0.4 + n2 * 1.8) * 0.5;

    // Soft cursor-reactive water ripple
    float dist = length(p - m);
    float ripple = sin(dist * 26.0 - uTime * 3.4) * exp(-dist * 3.6);

    float height = wave * 0.25 + ripple * 0.45 + n2 * 0.2;

    // Nocturnal obsidian & Mula midnight palette
    vec3 obsidian = vec3(0.039, 0.039, 0.039);
    vec3 mula = vec3(0.051, 0.106, 0.133);
    vec3 brass = vec3(0.784, 0.631, 0.353);

    vec3 col = mix(obsidian, mula, smoothstep(-0.35, 0.55, uv.y + height * 0.18));

    // Specular oar-brass glint along wave crests
    float crest = smoothstep(0.32, 0.68, height);
    col += brass * crest * 0.16;

    // Soft radial vignette
    float vig = smoothstep(1.05, 0.25, length(p));
    col *= mix(0.45, 1.0, vig);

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

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.55) },
      uResolution: {
        value: new THREE.Vector2(container.clientWidth, container.clientHeight),
      },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    let targetMouse = { x: 0.5, y: 0.55 };
    const onPointerMove = (e: PointerEvent) => {
      targetMouse = {
        x: e.clientX / Math.max(window.innerWidth, 1),
        y: e.clientY / Math.max(window.innerHeight, 1),
      };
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
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!inView || !renderer) return;
      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uMouse.value.x += (targetMouse.x - uniforms.uMouse.value.x) * 0.06;
      uniforms.uMouse.value.y += (targetMouse.y - uniforms.uMouse.value.y) * 0.06;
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
