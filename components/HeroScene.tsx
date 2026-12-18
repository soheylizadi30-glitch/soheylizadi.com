"use client";

import { useEffect, useRef } from "react";

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uSize;
  varying float vAlpha;

  void main() {
    vec3 p = position;

    // Vagues superposées
    float wave = sin(p.x * 0.35 + uTime * 0.8) * 0.6
               + sin(p.z * 0.5 + uTime * 0.6) * 0.4
               + sin((p.x + p.z) * 0.2 + uTime * 0.4) * 0.5;

    // Bosse qui suit la souris
    float d = distance(p.xz, uMouse);
    wave += exp(-d * d * 0.06) * 1.4;

    p.y += wave;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (8.0 / -mv.z);

    // Les points lointains s'effacent
    vAlpha = 1.0 - smoothstep(6.0, 38.0, -mv.z);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;

  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    float a = (1.0 - smoothstep(0.1, 0.5, r)) * vAlpha * uOpacity;
    gl_FragColor = vec4(uColor, a);
  }
`;

// Vague de particules en 3D derrière le titre de l'accueil
export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    let disposed = false;
    let cleanup = () => {};

    (async () => {
      // Three.js est chargé seulement après l'affichage de la page
      const THREE = await import("three");
      if (disposed) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isMobile = window.matchMedia("(max-width: 768px)").matches;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
      } catch {
        return; // WebGL indisponible : on garde simplement le halo
      }
      const pixelRatio = Math.min(window.devicePixelRatio, 1.5);
      renderer.setPixelRatio(pixelRatio);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      camera.position.set(0, 4, 14);
      camera.lookAt(0, 0, -4);

      // Grille de points
      const cols = isMobile ? 70 : 140;
      const rows = isMobile ? 40 : 70;
      const positions = new Float32Array(cols * rows * 3);
      let k = 0;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          positions[k++] = (i / (cols - 1) - 0.5) * 40;
          positions[k++] = 0;
          positions[k++] = -(j / (rows - 1)) * 30 + 6;
        }
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0, -6) },
          uSize: { value: (isMobile ? 3.2 : 4) * pixelRatio },
          uColor: { value: new THREE.Color() },
          uOpacity: { value: reduceMotion ? 1 : 0 },
        },
      });
      scene.add(new THREE.Points(geometry, material));

      const render = () => renderer.render(scene, camera);

      // Couleur = couleur d'accent du thème (clair ou sombre)
      const readColor = () => {
        const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
        if (accent) material.uniforms.uColor.value.set(accent);
        if (reduceMotion) render();
      };
      readColor();
      const themeObserver = new MutationObserver(readColor);
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = container;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        if (reduceMotion) render();
      };
      resize();
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(container);

      // Position de la souris projetée sur la grille
      const target = new THREE.Vector2(0, -6);
      const onPointer = (e: PointerEvent) => {
        target.set(
          (e.clientX / window.innerWidth - 0.5) * 28,
          -(1 - e.clientY / window.innerHeight) * 20 + 2
        );
      };

      // Pause quand la scène n'est pas visible
      let visible = true;
      const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      io.observe(container);

      let raf = 0;
      if (reduceMotion) {
        material.uniforms.uTime.value = 2;
        render();
      } else {
        window.addEventListener("pointermove", onPointer, { passive: true });
        const start = performance.now();
        const frame = () => {
          raf = requestAnimationFrame(frame);
          if (!visible || document.hidden) return;
          const u = material.uniforms;
          u.uTime.value = (performance.now() - start) / 1000;
          u.uMouse.value.lerp(target, 0.05);
          u.uOpacity.value += (1 - u.uOpacity.value) * 0.03; // apparition en fondu
          render();
        };
        frame();
      }

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", onPointer);
        themeObserver.disconnect();
        resizeObserver.disconnect();
        io.disconnect();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-screen [mask-image:linear-gradient(to_bottom,black_70%,transparent)]"
    />
  );
}
