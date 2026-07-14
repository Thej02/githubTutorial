"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function CameraRig() {
  const t = useRef(0);

  useFrame(({ camera }) => {
    t.current += 0.003;

    camera.position.y = 2 + Math.sin(t.current) * 0.12;
    camera.position.x = Math.sin(t.current * 0.5) * 0.08;

    camera.lookAt(
      new THREE.Vector3(
        0,
        2,
        0
      )
    );
  });

  return null;
}