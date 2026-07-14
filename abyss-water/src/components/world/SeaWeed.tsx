export default function Seaweed() {
  return (
    <>
      <mesh position={[-5, 0.6, 2]}>
        <cylinderGeometry args={[0.03, 0.05, 1.2]} />
        <meshStandardMaterial color="#1fb86c" />
      </mesh>

      <mesh position={[4, 0.6, -4]}>
        <cylinderGeometry args={[0.03, 0.05, 1.2]} />
        <meshStandardMaterial color="#27c975" />
      </mesh>

      <mesh position={[0, 0.6, 5]}>
        <cylinderGeometry args={[0.03, 0.05, 1.2]} />
        <meshStandardMaterial color="#35d37e" />
      </mesh>
    </>
  );
}