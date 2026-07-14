"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Bubbles() {
  const group = useRef<THREE.Group>(null);

  const bubbles = useMemo(() => {
    return Array.from({ length: 250 }, () => ({
      x: (Math.random() - 0.5) * 80,
      y: Math.random() * 20,
      z: (Math.random() - 0.5) * 80,
      size: Math.random() * 0.08 + 0.03,
      speed: Math.random() * 0.01 + 0.004,
    }));
  }, []);

  useFrame(() => {
    if (!group.current) return;

    group.current.children.forEach((bubble, i) => {
      bubble.position.y += bubbles[i].speed;

      if (bubble.position.y > 20) {
        bubble.position.y = 0;
      }
    });
  });

  return (
    <group ref={group}>
      {bubbles.map((bubble, i) => (
        <mesh
          key={i}
          position={[bubble.x, bubble.y, bubble.z]}
        >
          <sphereGeometry args={[bubble.size, 8, 8]} />
          <meshStandardMaterial
            color="#bfefff"
            transparent
            opacity={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}