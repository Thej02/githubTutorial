import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import World from "./components/world/World";
import Lighting from "./components/environment/Lighting";
import Fog from "./components/environment/Fog";

export default function App() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Canvas
        shadows
        camera={{ position: [0, 3, 8], fov: 60 }}
      >
        <color attach="background" args={["#021d33"]} />

        <Lighting />
        <Fog />

        <World />

        <OrbitControls />
      </Canvas>
    </div>
  );
}