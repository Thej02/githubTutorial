"use client";

import { useMemo } from "react";

export default function Bubbles() {
  const bubbles = useMemo(() => {
    return Array.from({ length: 250 }, () => ({
      x: (Math.random() - 0.5) * 80,
      y: Math.random() * 30,
      z: (Math.random() - 0.5) * 80,
      size: Math.random() * 0.12 + 0.03,
    }));
  }, []);

  return (
    <>
      {bubbles.map((bubble, i) => (
        <mesh
          key={i}
          position={[bubble.x, bubble.y, bubble.z]}
        >
          <sphereGeometry args={[bubble.size, 8, 8]} />
          <meshStandardMaterial
            color="#bfefff"
            transparent
            opacity={0.45}
          />
        </mesh>
      ))}
    </>
  );
}