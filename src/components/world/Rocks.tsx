export default function Rocks() {
  return (
    <>
      <mesh position={[-4, 0.4, -3]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.8, 0]} />
        <meshStandardMaterial color="#4b5d67" roughness={1} />
      </mesh>

      <mesh position={[3, 0.3, -5]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial color="#546873" roughness={1} />
      </mesh>

      <mesh position={[6, 0.5, 2]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#445862" roughness={1} />
      </mesh>

      <mesh position={[-7, 0.35, 4]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial color="#5d6d77" roughness={1} />
      </mesh>
    </>
  );
}