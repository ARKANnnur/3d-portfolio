export default function FakeLampLight({
  position,
}: {
  position: [number, number, number];
}) {
  const bulbPos: [number, number, number] = [
    position[0],
    position[1] + 4.7,
    position[2],
  ];

  return (
    <>
      <mesh position={bulbPos}>
        <sphereGeometry args={[0.2, 5, 5]} />
        <meshStandardMaterial
          color={'#ffe28a'}
          emissive={'#ffe28a'}
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>
      <mesh
        position={[position[0], 0, position[2]]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <circleGeometry args={[2, 16]} />
        <meshBasicMaterial color="#ffe28a" transparent opacity={0.4} />
      </mesh>

      {/* Cahaya PointLight */}
      <pointLight
        position={bulbPos}
        color="#ffe28a"
        intensity={10}
        distance={15}
        decay={2}
        castShadow={false} // Bisa true kalau butuh bayangan
      />
    </>
  );
}
