import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import * as THREE from "three";

type WebGLShaderManifestoProps = {
  title: string;
  body: string;
  ctaLabel: string;
  ctaTo: "/contact";
};

type SceneRefs = {
  scene: THREE.Scene | null;
  camera: THREE.OrthographicCamera | null;
  renderer: THREE.WebGLRenderer | null;
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.RawShaderMaterial> | null;
  uniforms: {
    resolution: { value: THREE.Vector2 };
    time: { value: number };
    xScale: { value: number };
    yScale: { value: number };
    distortion: { value: number };
  } | null;
  animationId: number | null;
};

const vertexShader = `
  attribute vec3 position;
  void main() {
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;
  uniform vec2 resolution;
  uniform float time;
  uniform float xScale;
  uniform float yScale;
  uniform float distortion;

  void main() {
    vec2 p = (gl_FragCoord.xy * 2.0 - resolution) / min(resolution.x, resolution.y);

    float d = length(p) * distortion;

    float rx = p.x * (1.0 + d);
    float gx = p.x;
    float bx = p.x * (1.0 - d);

    float r = 0.05 / abs(p.y + sin((rx + time) * xScale) * yScale);
    float g = 0.05 / abs(p.y + sin((gx + time) * xScale) * yScale);
    float b = 0.05 / abs(p.y + sin((bx + time) * xScale) * yScale);

    gl_FragColor = vec4(r, g, b, 1.0);
  }
`;

export function WebGLShaderManifesto({ title, body, ctaLabel, ctaTo }: WebGLShaderManifestoProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<SceneRefs>({
    scene: null,
    camera: null,
    renderer: null,
    mesh: null,
    uniforms: null,
    animationId: null,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const refs = sceneRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    refs.scene = new THREE.Scene();
    refs.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: false,
      antialias: true,
      powerPreference: "high-performance",
    });
    refs.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    refs.renderer.setClearColor(new THREE.Color(0x000000));
    refs.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    refs.uniforms = {
      resolution: { value: new THREE.Vector2(1, 1) },
      time: { value: 0 },
      xScale: { value: 1 },
      yScale: { value: 0.5 },
      distortion: { value: 0.05 },
    };

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(
        new Float32Array([-1, -1, 0, 1, -1, 0, -1, 1, 0, 1, -1, 0, -1, 1, 0, 1, 1, 0]),
        3,
      ),
    );

    const material = new THREE.RawShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: refs.uniforms,
      side: THREE.DoubleSide,
    });

    refs.mesh = new THREE.Mesh(geometry, material);
    refs.scene.add(refs.mesh);

    const render = () => {
      if (refs.renderer && refs.scene && refs.camera) {
        refs.renderer.render(refs.scene, refs.camera);
      }
    };

    const resize = () => {
      if (!refs.renderer || !refs.uniforms) return;
      const rect = section.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      refs.renderer.setSize(width, height, false);
      refs.uniforms.resolution.value.set(width, height);
      render();
    };

    const animate = () => {
      refs.animationId = null;
      if (refs.uniforms) {
        refs.uniforms.time.value += 0.01;
      }
      render();
      refs.animationId = window.requestAnimationFrame(animate);
    };

    let inView = false;
    const updateAnimation = () => {
      if (inView && !document.hidden && !reducedMotion) {
        if (refs.animationId === null) refs.animationId = window.requestAnimationFrame(animate);
      } else if (refs.animationId !== null) {
        window.cancelAnimationFrame(refs.animationId);
        refs.animationId = null;
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(section);
    resize();

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateAnimation();
    });
    visibilityObserver.observe(section);
    document.addEventListener("visibilitychange", updateAnimation);

    return () => {
      if (refs.animationId !== null) {
        window.cancelAnimationFrame(refs.animationId);
        refs.animationId = null;
      }
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", updateAnimation);
      if (refs.mesh) {
        refs.scene?.remove(refs.mesh);
        refs.mesh.geometry.dispose();
        refs.mesh.material.dispose();
      }
      refs.renderer?.dispose();
      refs.scene = null;
      refs.camera = null;
      refs.renderer = null;
      refs.mesh = null;
      refs.uniforms = null;
    };
  }, []);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      data-webgl-manifesto
      className="relative isolate overflow-hidden border-t border-border/40 bg-black px-4 py-24 text-white md:px-10 md:py-36"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 -z-10 block h-full w-full"
      />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_10%,rgba(255,255,255,0.04),transparent_36%),linear-gradient(180deg,rgba(0,0,0,0.18),rgba(0,0,0,0.62))]" />

      <div className="relative mx-auto w-full max-w-[1150px] border border-[#27272a] p-2">
        <div className="relative overflow-hidden border border-[#27272a] px-5 py-16 text-center md:px-10 md:py-24">
          <h2 className="mx-auto max-w-[760px] text-[clamp(2.2rem,9vw,3.4rem)] font-normal leading-[1.05] tracking-normal text-white md:text-[clamp(2.15rem,3.15vw,3.35rem)] md:leading-[1.06]">
            {title}
          </h2>
          <p className="mx-auto mt-8 max-w-[720px] px-2 text-center text-sm font-normal leading-relaxed text-foreground/72 md:mt-[clamp(4rem,12vh,7.5rem)] md:text-[16px] md:leading-[1.48] md:text-foreground/56">
            {body}
          </p>

          <div className="mt-12 flex justify-center">
            <Link
              to={ctaTo}
              className="relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full border border-white/70 px-9 text-base font-semibold text-white shadow-[0_0_6px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3.5px_rgba(255,255,255,0.09),inset_-3px_-3px_0.5px_-3.5px_rgba(255,255,255,0.85),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.6),inset_-1px_-1px_1px_-0.5px_rgba(255,255,255,0.6),inset_0_0_6px_6px_rgba(255,255,255,0.12),inset_0_0_2px_2px_rgba(255,255,255,0.06),0_0_12px_rgba(0,0,0,0.15)] transition duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <span className="absolute inset-0 -z-10 rounded-full bg-white/10 backdrop-blur-md" />
              <span className="relative z-10">{ctaLabel}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
