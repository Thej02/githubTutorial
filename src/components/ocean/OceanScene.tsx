"use client";
import CameraRig from "../camera/CameraRig";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import World from "../world/World";

export default function OceanScene() {
  return (
    <Canvas
      shadows
      camera={{
        position: [0, 2, 12],
        fov: 45,
      }}
    >
      {/* Background */}
      <color attach="background" args={["#02111d"]} />

      {/* Underwater Fog */}
      <fog attach="fog" args={["#02243b", 6, 35]} />

      {/* Lighting */}
      <ambientLight intensity={0.25} color="#5fc9ff" />

      <directionalLight
        position={[8, 12, 5]}
        intensity={3}
        color="#ffffff"
      />

      <pointLight
        position={[0, 6, 0]}
        intensity={12}
        color="#39d8ff"
      />

      {/* HDRI Environment */}
      <Environment preset="sunset" />

      {/* World */}
      <World />
      <EffectComposer>
  <Bloom
    intensity={0.8}
    luminanceThreshold={0.2}
    mipmapBlur
  />
</EffectComposer>

<World />

<CameraRig />

<EffectComposer>
  <Bloom
    intensity={0.8}
    luminanceThreshold={0.2}
    mipmapBlur
  />
</EffectComposer>

      {/* Temporary Controls */}
      <OrbitControls />
    </Canvas>
  );
}