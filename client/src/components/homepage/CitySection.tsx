"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "next-themes";
import { motion } from "motion/react";

type Car = {
  mesh: THREE.Mesh;
  lane: number;
  vertical: boolean;
  direction: number;
  position: number;
  speed: number;
};

export default function CitySection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const isDark = resolvedTheme === "dark";

    let seed = 7;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };

    const scene = new THREE.Scene();

    scene.fog = new THREE.Fog(
      isDark ? 0x042f2e : 0xd8f3ed,
      90,
      210
    );

    const camera = new THREE.PerspectiveCamera(38, 1, 1, 400);
    camera.position.set(90, 100, 90);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    // Lighting
    scene.add(
      new THREE.HemisphereLight(
        isDark ? 0x99f6e4 : 0xffffff,
        isDark ? 0x042f2e : 0x8bbdb0,
        isDark ? 0.9 : 1.5
      )
    );

    const sun = new THREE.DirectionalLight(
      isDark ? 0xc4e9e4 : 0xfff4d6,
      isDark ? 1.5 : 2.5
    );

    sun.position.set(-40, 70, 30);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    scene.add(sun);

    const ambientGlow = new THREE.PointLight(
      0x2dd4bf,
      isDark ? 1.5 : 0.3,
      120
    );

    ambientGlow.position.set(0, 25, 0);
    scene.add(ambientGlow);

    // Ground
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(96, 96),
      new THREE.MeshStandardMaterial({
        color: isDark ? 0x063b39 : 0xc8e8dc,
        roughness: 0.9,
      })
    );

    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // City grid
    const grid = new THREE.GridHelper(
      96,
      48,
      isDark ? 0x2dd4bf : 0x0f766e,
      isDark ? 0x0f766e : 0x86bdb0
    );

    grid.position.y = 0.02;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.2;
    scene.add(grid);

    // Roads
    const roadMaterial = new THREE.MeshStandardMaterial({
      color: isDark ? 0x102c2b : 0x536c68,
      roughness: 0.85,
    });

    const roadPositions = [-36, -18, 0, 18, 36];

    roadPositions.forEach((position) => {
      const vertical = new THREE.Mesh(
        new THREE.PlaneGeometry(4, 96),
        roadMaterial
      );

      vertical.rotation.x = -Math.PI / 2;
      vertical.position.set(position, 0.05, 0);
      scene.add(vertical);

      const horizontal = new THREE.Mesh(
        new THREE.PlaneGeometry(96, 4),
        roadMaterial
      );

      horizontal.rotation.x = -Math.PI / 2;
      horizontal.position.set(0, 0.05, position);
      scene.add(horizontal);
    });

    // Road markings
    const lineMaterial = new THREE.MeshBasicMaterial({
      color: 0xd5e7d9,
      transparent: true,
      opacity: 0.6,
    });

    roadPositions.forEach((position) => {
      for (let i = -5; i <= 5; i++) {
        const line1 = new THREE.Mesh(
          new THREE.PlaneGeometry(0.12, 0.7),
          lineMaterial
        );

        line1.rotation.x = -Math.PI / 2;
        line1.position.set(position, 0.075, i * 8);
        scene.add(line1);

        const line2 = new THREE.Mesh(
          new THREE.PlaneGeometry(0.7, 0.12),
          lineMaterial
        );

        line2.rotation.x = -Math.PI / 2;
        line2.position.set(i * 8, 0.075, position);
        scene.add(line2);
      }
    });

    // Building window texture
    const textureCanvas = document.createElement("canvas");
    textureCanvas.width = 128;
    textureCanvas.height = 256;

    const ctx = textureCanvas.getContext("2d");

    if (ctx) {
      ctx.fillStyle = isDark ? "#123b39" : "#8caeaa";
      ctx.fillRect(0, 0, 128, 256);

      for (let row = 0; row < 12; row++) {
        for (let col = 0; col < 5; col++) {
          const lit = random() > 0.3;

          ctx.fillStyle = isDark
            ? lit
              ? "#b6f5df"
              : "#174b45"
            : lit
              ? "#e5f5db"
              : "#688e85";

          ctx.fillRect(
            col * 25 + 5,
            row * 21 + 5,
            15,
            12
          );
        }
      }
    }

    const windowTexture = new THREE.CanvasTexture(textureCanvas);
    windowTexture.colorSpace = THREE.SRGBColorSpace;

    // Buildings
    const buildings: THREE.Mesh[] = [];

    const buildingPositions = [
      [-3.5, -3.5],
      [3.5, -3.5],
      [-3.5, 3.5],
      [3.5, 3.5],
    ];

    const topMaterial = new THREE.MeshStandardMaterial({
      color: isDark ? 0x28776d : 0x9ccdc0,
      roughness: 0.45,
    });

    [-27, -9, 9, 27].forEach((centerX) => {
      [-27, -9, 9, 27].forEach((centerZ) => {
        buildingPositions.forEach(([offsetX, offsetZ]) => {
          const width = 4.5 + random() * 1.5;
          const depth = 4.5 + random() * 1.5;

          const distance = Math.hypot(centerX, centerZ);
          const height =
            6 + random() * 16 + (40 - Math.min(distance, 40)) * 0.3;

          const sideMaterial = new THREE.MeshStandardMaterial({
            map: windowTexture,
            color: isDark ? 0xb2d5ce : 0xd3e4df,
            emissive: isDark ? 0x9cebdc : 0x000000,
            emissiveMap: windowTexture,
            emissiveIntensity: isDark ? 0.55 : 0.05,
            roughness: 0.5,
            metalness: 0.15,
          });

          const geometry = new THREE.BoxGeometry(
            width,
            height,
            depth
          );

          geometry.translate(0, height / 2, 0);

          const building = new THREE.Mesh(geometry, [
            sideMaterial,
            sideMaterial,
            topMaterial,
            topMaterial,
            sideMaterial,
            sideMaterial,
          ]);

          building.position.set(
            centerX + offsetX,
            0,
            centerZ + offsetZ
          );

          building.castShadow = true;
          building.receiveShadow = true;

          building.scale.y = 0.001;
          building.userData.delay = random() * 1.5;

          scene.add(building);
          buildings.push(building);

          // Rooftop
          const roof = new THREE.Mesh(
            new THREE.BoxGeometry(width + 0.2, 0.35, depth + 0.2),
            topMaterial
          );

          roof.position.set(
            centerX + offsetX,
            height,
            centerZ + offsetZ
          );

          roof.castShadow = true;
          scene.add(roof);
          building.userData.roof = roof;
        });
      });
    });

    // Trees
    const treeMaterial = new THREE.MeshStandardMaterial({
      color: isDark ? 0x176a55 : 0x459b75,
      roughness: 1,
    });

    const trunkMaterial = new THREE.MeshStandardMaterial({
      color: 0x76523b,
    });

    const treePositions = [
      [-6, -42], [-12, -42], [6, -42], [12, -42],
      [-6, 42], [-12, 42], [6, 42], [12, 42],
      [-42, -6], [-42, 6], [42, -6], [42, 6],
      [-42, -24], [42, 24], [-24, 42], [24, -42],
    ];

    treePositions.forEach(([x, z]) => {
      const tree = new THREE.Group();

      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.2, 1.2, 8),
        trunkMaterial
      );

      trunk.position.y = 0.6;

      const leaves = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.9, 1),
        treeMaterial
      );

      leaves.position.y = 1.6;

      tree.add(trunk, leaves);
      tree.position.set(x, 0, z);
      scene.add(tree);
    });

    // Moving traffic
    const cars: Car[] = [];

    const carColors = isDark
      ? [0xfde68a, 0xffffff, 0xfb7185, 0x99f6e4]
      : [0xffffff, 0xfef3c7, 0x0f766e, 0xfda4af];

    for (let i = 0; i < 30; i++) {
      const vertical = random() > 0.5;
      const direction = random() > 0.5 ? 1 : -1;
      const lane = roadPositions[
        Math.floor(random() * roadPositions.length)
      ];

      const geometry = new THREE.BoxGeometry(
        vertical ? 1 : 2,
        0.55,
        vertical ? 2 : 1
      );

      const material = new THREE.MeshStandardMaterial({
        color: carColors[i % carColors.length],
        emissive: isDark ? carColors[i % carColors.length] : 0x000000,
        emissiveIntensity: isDark ? 0.3 : 0,
      });

      const car = new THREE.Mesh(geometry, material);

      car.position.y = 0.4;
      car.castShadow = true;
      scene.add(car);

      cars.push({
        mesh: car,
        lane: lane + direction * 0.8,
        vertical,
        direction,
        position: random() * 90 - 45,
        speed: 5 + random() * 7,
      });
    }

    // Camera controls
    let theta = 0.7;
    let phi = 1.05;
    let radius = 112;

    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const pointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.style.cursor = "grabbing";
      canvas.setPointerCapture(e.pointerId);
    };

    const pointerMove = (e: PointerEvent) => {
      if (!dragging) return;

      theta -= (e.clientX - lastX) * 0.006;

      phi = THREE.MathUtils.clamp(
        phi - (e.clientY - lastY) * 0.004,
        0.55,
        1.35
      );

      lastX = e.clientX;
      lastY = e.clientY;
    };

    const pointerUp = () => {
      dragging = false;
      canvas.style.cursor = "grab";
    };

    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      radius = THREE.MathUtils.clamp(
        radius + e.deltaY * 0.04,
        75,
        155
      );
    };

    canvas.addEventListener("pointerdown", pointerDown);
    canvas.addEventListener("pointermove", pointerMove);
    canvas.addEventListener("pointerup", pointerUp);
    canvas.addEventListener("pointercancel", pointerUp);
    canvas.addEventListener("wheel", wheel, { passive: false });

    // Responsive
    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (!width || !height) return;

      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    // Animation loop (no THREE.Clock)
    let elapsed = 0;
    let previousTime = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    renderer.setAnimationLoop((time) => {
      const delta = previousTime
        ? Math.min((time - previousTime) / 1000, 0.05)
        : 0;

      previousTime = time;
      elapsed += delta;

      if (!dragging && !reducedMotion) {
        theta += delta * 0.1;
      }

      camera.position.set(
        Math.sin(phi) * Math.cos(theta) * radius,
        Math.cos(phi) * radius,
        Math.sin(phi) * Math.sin(theta) * radius
      );

      camera.lookAt(0, 5, 0);

      buildings.forEach((building) => {
        const progress = THREE.MathUtils.clamp(
          (elapsed - building.userData.delay) / 1.3,
          0,
          1
        );

        building.scale.y =
          1 - Math.pow(1 - progress, 3);

        const roof = building.userData.roof as THREE.Mesh;
        roof.visible = progress > 0.98;
      });

      cars.forEach((car) => {
        car.position += car.direction * car.speed * delta;

        if (car.position > 46) car.position = -46;
        if (car.position < -46) car.position = 46;

        if (car.vertical) {
          car.mesh.position.set(car.lane, 0.4, car.position);
        } else {
          car.mesh.position.set(car.position, 0.4, car.lane);
        }
      });

      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      observer.disconnect();

      canvas.removeEventListener("pointerdown", pointerDown);
      canvas.removeEventListener("pointermove", pointerMove);
      canvas.removeEventListener("pointerup", pointerUp);
      canvas.removeEventListener("pointercancel", pointerUp);
      canvas.removeEventListener("wheel", wheel);

      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();

          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

          materials.forEach((material) => {
            Object.values(material).forEach((value) => {
              if (value instanceof THREE.Texture) value.dispose();
            });
            material.dispose();
          });
        }
      });

      window.cancelAnimationFrame(0);
      renderer.dispose();
    };
  }, [resolvedTheme]);

  return (
    <section className="relative w-full overflow-hidden bg-[#effaf6] py-16 text-[#073b39] transition-colors duration-500 dark:bg-[#042f2e] dark:text-[#e6fffb] md:py-24">

      <motion.div initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }} className="mx-auto grid min-h-[600px] container grid-cols-1 items-center gap-5 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">

        {/* Left Content */}
        <div className="relative z-10 max-w-[480px]">

          <h2 className="text-5xl font-bold leading-[1.05] tracking-[-2px] sm:text-6xl lg:text-[76px]">
            Better Infrastructure
            <br />
            <span className="text-teal-600 dark:text-teal-400">
               Smarter Communities.
            </span>
          </h2>

          <p className="mt-7 max-w-105 text-base leading-8 text-[#426e65] dark:text-[#b8ede5]">
            Bringing urban infrastructure into one connected experience. Explore city systems, understand public services, and discover how better coordination can create safer, smarter communities.
          </p>

          <div className="mt-10 flex items-center gap-3 text-sm text-teal-700 dark:text-teal-300">
            <span className="text-2xl">↔</span>
            Drag to explore the city
          </div>
        </div>

        {/* Right 3D City */}
        <div className="relative h-[430px] w-full min-w-0 sm:h-[520px] lg:h-[620px]">

          <div className="pointer-events-none absolute inset-0 rounded-full bg-teal-400/10 blur-[90px] dark:bg-teal-400/10" />

          <canvas
            ref={canvasRef}
            className="relative z-10 block h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
            aria-label="Interactive 3D city model"
          />

          <div className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-teal-500/20 bg-white/70 px-4 py-2 text-xs text-teal-800 shadow-sm backdrop-blur-md dark:bg-[#052e2b]/70 dark:text-teal-100">
            Drag to rotate · Scroll to zoom
          </div>
        </div>
      </motion.div>
    </section>
  );
}
