export default function Floor() {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow
    >
      <planeGeometry args={[200, 200]} />

      <meshStandardMaterial
        color="#05233c"
        roughness={1}
      />
    </mesh>
  );
}