"use client";

import { useEffect, useRef } from "react";

export default function ThreeBackground({ mouseNorm }) {
  const mountRef = useRef(null);
  const stateRef = useRef({});

  useEffect(() => {
    if (typeof window === "undefined") return;

    let animId;
    let mounted = true;

    const setup = async () => {
      const THREE = await import("three");
      if (!mounted) return;

      const mount = mountRef.current;
      if (!mount) return;

      const W = mount.clientWidth;
      const H = mount.clientHeight;

      // Scene
      const scene = new THREE.Scene();

      // Camera
      const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 1000);
      camera.position.set(0, 0, 30);

      // Renderer
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(W, H);
      renderer.setClearColor(0x000000, 0);
      mount.appendChild(renderer.domElement);

      // Primary icosahedron wireframe — large, very slow
      const geoA = new THREE.IcosahedronGeometry(10, 2);
      const edgesA = new THREE.EdgesGeometry(geoA);
      const matA = new THREE.LineBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.08,
      });
      const meshA = new THREE.LineSegments(edgesA, matA);
      scene.add(meshA);

      // Secondary icosahedron — slightly smaller, counter-rotate
      const geoB = new THREE.IcosahedronGeometry(16, 1);
      const edgesB = new THREE.EdgesGeometry(geoB);
      const matB = new THREE.LineBasicMaterial({
        color: 0x1d4ed8,
        transparent: true,
        opacity: 0.04,
      });
      const meshB = new THREE.LineSegments(edgesB, matB);
      scene.add(meshB);

      stateRef.current = { renderer, scene, camera, meshA, meshB, THREE };

      let t = 0;
      const animate = () => {
        if (!mounted) return;
        animId = requestAnimationFrame(animate);
        t += 0.00055;

        meshA.rotation.x = t * 0.38;
        meshA.rotation.y = t * 0.55;
        meshA.rotation.z = t * 0.12;

        meshB.rotation.x = -t * 0.22;
        meshB.rotation.y = -t * 0.3;
        meshB.rotation.z = t * 0.08;

        renderer.render(scene, camera);
      };
      animate();

      const onResize = () => {
        if (!mount) return;
        const w = mount.clientWidth;
        const h = mount.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener("resize", onResize);
      stateRef.current.onResize = onResize;
    };

    setup();

    return () => {
      mounted = false;
      cancelAnimationFrame(animId);
      const { renderer, onResize } = stateRef.current;
      if (onResize) window.removeEventListener("resize", onResize);
      if (renderer) {
        renderer.dispose();
        const canvas = renderer.domElement;
        if (canvas?.parentNode) canvas.parentNode.removeChild(canvas);
      }
    };
  }, []);

  // Mouse parallax — shift camera very subtly
  useEffect(() => {
    const { camera } = stateRef.current;
    if (!camera || !mouseNorm) return;
    const tx = (mouseNorm.x - 0.5) * 4;
    const ty = -(mouseNorm.y - 0.5) * 3;
    camera.position.x += (tx - camera.position.x) * 0.035;
    camera.position.y += (ty - camera.position.y) * 0.035;
  }, [mouseNorm]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
