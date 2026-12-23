import { useEffect, useRef } from "react";
import * as THREE from "three";
import { researchInterests } from "@/data/profile";
import { sceneState } from "@/lib/sceneState";
import { fragmentShader, vertexShader } from "./shaders";
import { buildTargets } from "./targets";

const PALETTE = ["#00FFAA", "#00AAFF", "#FF3C6E"];
const ORIGIN = new THREE.Vector2(0, 0);

// Colours stay in sRGB end to end: the shader writes them straight to the canvas.
const rgb = (hex: string) => {
  const c = parseInt(hex.slice(1), 16);
  return new THREE.Vector3(((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255);
};

const bump = (s: number, center: number) => Math.max(0, 1 - Math.abs(s - center) * 1.25);

const lerpAngle = (a: number, b: number, t: number) => {
  const d = Math.atan2(Math.sin(b - a), Math.cos(b - a));
  return a + d * t;
};

export default function PointCloud() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrow = window.innerWidth < 768;
    const count = narrow ? 7000 : 15000;
    sceneState.points = count;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const t = buildTargets(count);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(t.sphere, 3));
    geometry.setAttribute("aT1", new THREE.BufferAttribute(t.clusters, 3));
    geometry.setAttribute("aT2", new THREE.BufferAttribute(t.wave, 3));
    geometry.setAttribute("aT3", new THREE.BufferAttribute(t.knot, 3));
    geometry.setAttribute("aT4", new THREE.BufferAttribute(t.page, 3));
    geometry.setAttribute("aRand", new THREE.BufferAttribute(t.rand, 4));
    geometry.setAttribute("aCluster", new THREE.BufferAttribute(t.cluster, 1));

    const uniforms = {
      uTime: { value: 0 },
      uStage: { value: sceneState.stage },
      uIntro: { value: reduce ? 1 : 0 },
      uPixelRatio: { value: renderer.getPixelRatio() },
      uSize: { value: narrow ? 3.0 : 2.9 },
      uOpacity: { value: narrow ? 0.75 : 0.95 },
      uMouse: { value: new THREE.Vector3(99, 99, 0) },
      uMouseStrength: { value: 0 },
      uPalette: { value: PALETTE.map(rgb) },
      uClusterColors: { value: researchInterests.map((i) => rgb(i.color)) },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geometry, material);
    points.frustumCulled = false;
    const group = new THREE.Group();
    group.add(points);
    scene.add(group);

    // Where the cloud sits: right of the text on wide screens, centred and dimmer behind it on phones.
    const layout = { x: 0, y: 0, scale: 1 };
    const resize = () => {
      const w = el.clientWidth || window.innerWidth;
      const h = el.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const visibleH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const visibleW = visibleH * camera.aspect;
      if (w >= 1024) Object.assign(layout, { x: visibleW * 0.23, y: 0, scale: 0.95 });
      else if (w >= 768) Object.assign(layout, { x: visibleW * 0.18, y: 0, scale: 0.82 });
      else Object.assign(layout, { x: 0, y: visibleH * 0.06, scale: Math.min(0.8, visibleW / 4.4) });
    };
    resize();
    group.position.set(layout.x, layout.y, 0);
    group.scale.setScalar(layout.scale);

    const pointer = new THREE.Vector2();
    const parallax = new THREE.Vector2();
    let pointerActive = false;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      pointerActive = true;
    };
    const onPointerOut = (e: PointerEvent) => {
      if (!e.relatedTarget) pointerActive = false;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerout", onPointerOut, { passive: true });
    window.addEventListener("resize", resize);

    const ray = new THREE.Vector3();
    let last = performance.now();
    let elapsed = 0;
    let spin = 0;
    let stage = sceneState.stage;
    let strength = 0;
    let raf = 0;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const now = performance.now();
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      elapsed += dt;

      stage += (sceneState.stage - stage) * (1 - Math.exp(-dt * (reduce ? 14 : 2.6)));
      uniforms.uStage.value = stage;
      uniforms.uTime.value = reduce ? 0 : elapsed;
      if (!reduce) uniforms.uIntro.value = Math.min(1, elapsed / 2.8);

      // The waveform and the page turn to face the viewer; the other shapes keep turning slowly.
      const face = Math.min(1, Math.max(bump(stage, 2), bump(stage, 4)));
      const faceS = face * face * (3 - 2 * face);
      if (!reduce) spin += dt * 0.07 * (1 - faceS);
      parallax.lerp(pointerActive && !reduce ? pointer : ORIGIN, 0.04);
      group.rotation.y = lerpAngle(spin, 0, faceS) + parallax.x * 0.25;
      group.rotation.x = -parallax.y * 0.12;

      group.position.x += (layout.x - group.position.x) * 0.08;
      group.position.y += (layout.y - group.position.y) * 0.08;
      group.scale.setScalar(group.scale.x + (layout.scale - group.scale.x) * 0.08);

      ray.set(pointer.x, pointer.y, 0.5).unproject(camera).sub(camera.position).normalize();
      uniforms.uMouse.value.copy(camera.position).addScaledVector(ray, -camera.position.z / ray.z);
      strength += ((pointerActive && !reduce ? 1 : 0) - strength) * 0.08;
      uniforms.uMouseStrength.value = strength;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("resize", resize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="scene-canvas" />;
}
