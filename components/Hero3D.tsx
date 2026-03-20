"use client";

import { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Line } from "@react-three/drei";

const SPHERE_POSITIONS: [number, number, number][] = [
  [-3, 2, -2], [-2, -1, 1], [1, 2, -1], [2, -2, 0], [-1, 1, 2],
  [3, 0, -2], [-2, 2, 1], [0, -3, 0], [2, 1, -1], [-3, -1, -1],
  [1, -2, 2], [-1, -1, -2], [2, 2, 1], [-2, 0, 2], [0, 2, -2],
];

function NetworkSpheres() {
  const connections = useMemo(() => {
    const lines: [number, number, number][][] = [];
    for (let i = 0; i < 8; i++) {
      const a = SPHERE_POSITIONS[i];
      const b = SPHERE_POSITIONS[(i + 3) % SPHERE_POSITIONS.length];
      lines.push([a, b]);
    }
    return lines;
  }, []);

  return (
    <group>
      {SPHERE_POSITIONS.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.1 + (i % 3) * 0.05, 16, 16]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? "#22d3ee" : "#c5ccd6"}
            metalness={0.9}
            roughness={0.2}
            emissive={i % 3 === 0 ? "#06b6d4" : "#64748b"}
            emissiveIntensity={0.1}
          />
        </mesh>
      ))}
      {connections.map((points, i) => (
        <Line key={i} points={points} color="#22d3ee" lineWidth={0.5} />
      ))}
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={0.8} />
        <pointLight position={[-10, -10, -5]} intensity={0.2} color="#22d3ee" />
        <NetworkSpheres />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.2} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 2} />
      </Canvas>
    </div>
  );
}
