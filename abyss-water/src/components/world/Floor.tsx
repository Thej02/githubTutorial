export default function Floor() {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow
    >
      <planeGeometry args={[200, 200]} />

      <meshStandardMaterial
        color="#03233d"
        metalness={0.15}
        roughness={0.95}
      />
    </mesh>
  );
}