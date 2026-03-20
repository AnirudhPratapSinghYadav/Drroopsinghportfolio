"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import type { Group } from "three";

const SPHERE_POSITIONS: [number, number, number][] = [
  [-2, 1, -1], [1, -1, 0], [-1, 2, 0], [2, 0, -1], [0, -2, 1],
  [-2, -1, 0], [1, 1, -1], [0, 1, 1],
];

function Molecules() {
  const groupRef = useRef<Group>(null);
  const connections = useMemo(() => {
    const lines: [number, number, number][][] = [];
    for (let i = 0; i < 5; i++) {
      const a = SPHERE_POSITIONS[i];
      const b = SPHERE_POSITIONS[(i + 2) % SPHERE_POSITIONS.length];
      lines.push([a, b]);
    }
    return lines;
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.08;
  });

  return (
    <group ref={groupRef}>
      {SPHERE_POSITIONS.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.06 + (i % 2) * 0.03, 12, 12]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#06B6D4" : "#C9A84C"}
            metalness={0.8}
            roughness={0.3}
            emissive={i % 2 === 0 ? "#0891B2" : "#B8860B"}
            emissiveIntensity={0.15}
          />
        </mesh>
      ))}
      {connections.map((points, i) => (
        <Line key={i} points={points} color="#06B6D4" lineWidth={0.3} />
      ))}
    </group>
  );
}

export default function SectionMolecules() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} dpr={1}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={0.6} color="#06B6D4" />
        <pointLight position={[-5, -5, 5]} intensity={0.3} color="#C9A84C" />
        <Molecules />
      </Canvas>
    </div>
  );
}
