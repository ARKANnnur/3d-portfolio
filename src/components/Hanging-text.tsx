import { Line, Text3D } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { RapierRigidBody, RigidBody } from '@react-three/rapier';
import { useRef, useState, useLayoutEffect } from 'react';
import * as THREE from 'three';

export function HangingText({}) {
  // 1. Siapkan Ref untuk text dan State untuk menyimpan posisi tali
  const textPhysiRef = useRef<RapierRigidBody>(null);
  const textRef = useRef<THREE.Mesh>(null);
  const [ropePoints, setRopePoints] = useState<THREE.Vector3[]>([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 1, 0),
  ]); // Nilai awal sementara

  // 2. Gunakan useLayoutEffect untuk mengukur setelah render
  useLayoutEffect(() => {
    // Pastikan ref sudah terpasang
    if (textRef.current) {
      const textMesh = textRef.current;

      // 3. Hitung bounding box dari geometri text
      // Bounding box memberikan informasi ukuran dalam koordinat LOKAL
      textMesh.geometry.computeBoundingBox();
      const box = textMesh.geometry.boundingBox!;

      // 4. Kalkulasi titik tengah atas (top-center) dalam koordinat LOKAL
      const topY = box.max.y;
      const centerX = box.min.x + (box.max.x - box.min.x) / 2;

      // 5. Dapatkan posisi dasar dari Text3D (koordinat DUNIA)
      const textBasePosition = textMesh.position;

      // 6. Tentukan posisi titik bawah dan atas tali di koordinat DUNIA
      const ropeBottom = new THREE.Vector3(
        textBasePosition.x + centerX, // Posisi X text + offset tengah X lokal
        textBasePosition.y + topY, // Posisi Y text + offset atas Y lokal
        textBasePosition.z // Posisi Z text
      );

      const ropeTop = new THREE.Vector3()
        .copy(ropeBottom)
        .add(new THREE.Vector3(0, 3, 0)); // Buat tali 3 unit lebih tinggi

      // 7. Update state dengan posisi tali yang sudah benar
      setRopePoints([ropeBottom, ropeTop]);
    }
  }, []); // Array dependensi kosong agar hanya berjalan sekali setelah render pertama

  useFrame((state, delta) => {
    if (textPhysiRef.current) {
      const randomY = (Math.random() * 2 - 1) * 1.5;
      textPhysiRef.current.setAngvel(new THREE.Vector3(0, randomY, 0), true);
    }
  });

  return (
    <>
      <Line
        points={ropePoints} // Gunakan posisi dari state
        color="black"
        lineWidth={3}
      />
      <RigidBody
        type="dynamic"
        colliders="cuboid"
        name="hanging-text"
        ref={textPhysiRef}
        gravityScale={0}
      >
        <Text3D
          font="/font/Sub.json"
          ref={textRef}
          size={1.4}
          height={0.4}
          position={[0, 3, 40]} // Atur posisi dasar di sini
        >
          A
          <meshNormalMaterial />
        </Text3D>
      </RigidBody>
    </>
  );
}
