"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import ThreeGlobe from "three-globe";

const GLOBE_POINTS = [
  { lat: 50, lng: 10, label: "Europe", size: 0.4 },
  { lat: 52, lng: 5, label: "Netherlands", size: 0.5 },
  { lat: 40, lng: -98, label: "USA", size: 0.5 },
  { lat: 20, lng: 77, label: "India", size: 0.6 },
  { lat: 35, lng: 105, label: "China", size: 0.5 },
];

function GlobeScene() {
  const globeRef = useRef<ThreeGlobe | null>(null);

  const globe = useMemo(() => {
    const g = new ThreeGlobe({ animateIn: true, waitForGlobeReady: false })
      .showGlobe(true)
      .showAtmosphere(true)
      .atmosphereColor("#06B6D4")
      .atmosphereAltitude(0.25)
      .showGraticules(true)
      .globeImageUrl("https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-dark.jpg")
      .pointsData(GLOBE_POINTS)
      .pointColor(() => "#06B6D4")
      .pointAltitude(0.03)
      .pointRadius(0.4);
    globeRef.current = g;
    return g;
  }, []);

  useFrame((_, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <primitive object={globe} />
  );
}

export default function Globe3D() {
  return (
    <div className="relative w-full aspect-video max-w-2xl mx-auto rounded-xl overflow-hidden bg-navy/50 border border-slate-light/20 min-h-[280px]">
      <Canvas
        camera={{ position: [0, 0, 3.5], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} />
        <pointLight position={[-10, -10, -5]} intensity={0.4} color="#06B6D4" />
        <GlobeScene />
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.8}
          minDistance={2.5}
          maxDistance={5}
        />
      </Canvas>
      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">
        {GLOBE_POINTS.map((p, i) => (
          <span key={i} className="text-xs text-muted bg-navy/90 px-2 py-1 rounded border border-cyan/30">
            {p.label}
          </span>
        ))}
      </div>
    </div>
  );
}
