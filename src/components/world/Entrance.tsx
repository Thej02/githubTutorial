export default function Entrance() {
  return (
    <group>

      <mesh position={[0, 3, 0]}>
        <boxGeometry args={[8,6,2]} />
        <meshStandardMaterial color="#293241" />
      </mesh>

      <mesh position={[-1.3,1.2,1.05]}>
        <boxGeometry args={[1.5,2.5,.2]} />
        <meshStandardMaterial color="#6b4f2a" />
      </mesh>

      <mesh position={[1.3,1.2,1.05]}>
        <boxGeometry args={[1.5,2.5,.2]} />
        <meshStandardMaterial color="#6b4f2a" />
      </mesh>

    </group>
  );
}