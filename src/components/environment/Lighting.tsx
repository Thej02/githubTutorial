export default function Lighting() {
  return (
    <>
      <ambientLight intensity={2} />

      <directionalLight
        position={[10, 10, 10]}
        intensity={10}
        color="white"
      />
    </>
  );
}