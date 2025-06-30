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
  followRotation?: boolean;
}

export function ChaseCamera({
  target,
  offset = new THREE.Vector3(0, 3, 7), // Kamera 3 unit di atas, 7 unit di belakang
  lookAtOffset = new THREE.Vector3(0, 2, 0), // Kamera melihat sedikit di atas pivot target
  smoothness = 0.05,
  followRotation = true,
}: ChaseCameraProps) {
  const { camera } = useThree();
  camera.position.z = 50;

  const desiredPosition = useRef(new THREE.Vector3()).current;
  const desiredLookAt = useRef(new THREE.Vector3()).current;

useFrame(() => {
    if (!target || !target.current) {
      return;
    }

    // Dapatkan posisi dan rotasi dari RigidBody
    const targetPosition = target.current.translation();
    const targetRotation = target.current.rotation();

    if (followRotation) {
      // === SOLUSI: TERAPKAN ROTASI TARGET PADA OFFSET ===
      
      // 1. Buat quaternion dari rotasi target
      const targetQuaternion = new THREE.Quaternion(
        targetRotation.x,
        targetRotation.y,
        targetRotation.z,
        targetRotation.w
      );

      // 2. Terapkan rotasi pada offset kamera
      const rotatedOffset = offset.clone().applyQuaternion(targetQuaternion);
      const rotatedLookAtOffset = lookAtOffset.clone().applyQuaternion(targetQuaternion);

      // 3. Hitung posisi ideal kamera dengan offset yang sudah dirotasi
      desiredPosition.copy(targetPosition).add(rotatedOffset);

      // 4. Hitung titik look-at dengan offset yang sudah dirotasi
      desiredLookAt.copy(targetPosition).add(rotatedLookAtOffset);

    } else {
      // Mode lama: hanya mengikuti posisi tanpa rotasi
      desiredPosition.copy(targetPosition).add(offset);
      desiredLookAt.copy(targetPosition).add(lookAtOffset);
    }

    // 5. Interpolasi posisi kamera
    camera.position.lerp(desiredPosition, smoothness);

    // 6. Arahkan kamera ke titik tersebut
    camera.lookAt(desiredLookAt);
  });

  return null;
}
