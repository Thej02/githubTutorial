export default function Coral() {
  return (
    <>
      <mesh position={[-2, 0.5, -2]}>
        <cylinderGeometry args={[0.08, 0.12, 1]} />
        <meshStandardMaterial color="#ff6ea8" />
      </mesh>

      <mesh position={[2, 0.5, 3]}>
        <cylinderGeometry args={[0.08, 0.12, 1]} />
        <meshStandardMaterial color="#ff8ec7" />
      </mesh>

      <mesh position={[5, 0.5, -1]}>
        <cylinderGeometry args={[0.08, 0.12, 1]} />
        <meshStandardMaterial color="#ff5f90" />
      </mesh>
    </>
  );
}