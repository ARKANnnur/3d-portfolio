// components/ChaseCamera.jsx
import { useRef } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RapierRigidBody } from '@react-three/rapier'; // Impor tipe untuk type-safety

// Props
// - target: Sekarang mengharapkan React.RefObject<RapierRigidBody | null>
interface ChaseCameraProps {
  target: React.RefObject<RapierRigidBody | null>;
  offset?: THREE.Vector3;
  lookAtOffset?: THREE.Vector3;
  smoothness?: number;
}

export function ChaseCamera({
  target,
  offset = new THREE.Vector3(0, 3, 7), // Kamera 3 unit di atas, 7 unit di belakang
  lookAtOffset = new THREE.Vector3(0, 1, 0), // Kamera melihat sedikit di atas pivot target
  smoothness = 0.05,
}: ChaseCameraProps) {
  const { camera } = useThree();
  camera.position.z = 50;

  const desiredPosition = useRef(new THREE.Vector3()).current;
  const desiredLookAt = useRef(new THREE.Vector3()).current;

  useFrame(() => {
    // Periksa apakah target (RigidBody) sudah ada
    if (!target || !target.current) {
      return;
    }

    // PERUBAHAN UTAMA DI SINI:
    // Dapatkan posisi dari RigidBody menggunakan metode .translation()
    const targetPosition = target.current.translation();

    // 1. Hitung posisi ideal kamera
    // .add() akan memodifikasi desiredPosition, jadi kita copy dulu
    desiredPosition.copy(targetPosition).add(offset);

    // 2. Interpolasi posisi kamera
    camera.position.lerp(desiredPosition, smoothness);

    // 3. Hitung titik yang akan dilihat kamera
    desiredLookAt.copy(targetPosition).add(lookAtOffset);

    // 4. Arahkan kamera ke titik tersebut
    camera.lookAt(desiredLookAt);
  });

  return null;
}
