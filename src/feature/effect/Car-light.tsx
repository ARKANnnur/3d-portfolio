// components/CarFlashlight.tsx
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { RapierRigidBody } from '@react-three/rapier';

interface CarFlashlightProps {
  target: React.RefObject<RapierRigidBody | null>;
}

export default function CarFlashlight({ target }: CarFlashlightProps) {
  const lightRef = useRef<THREE.SpotLight>(null);
  const targetRef = useRef<THREE.Object3D>(new THREE.Object3D());

  useFrame(() => {
    if (!target.current || !lightRef.current) return;

    // Ambil posisi dan rotasi mobil
    const carPos = target.current.translation();
    const carRot = target.current.rotation();

    // Ubah ke THREE.js Vector3 dan Quaternion
    const position = new THREE.Vector3(carPos.x, carPos.y + 1.2, carPos.z); // agak di atas bodi mobil
    const quaternion = new THREE.Quaternion(
      carRot.x,
      carRot.y,
      carRot.z,
      carRot.w
    );

    // Offset senter dari posisi mobil (misalnya agak ke depan)
    const offset = new THREE.Vector3(0, 0.2, 0); // senter di depan mobil
    offset.applyQuaternion(quaternion);

    // Update posisi dan arah cahaya
    lightRef.current.position.copy(position.clone().add(offset));

    // Tentukan ke mana cahaya mengarah
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(quaternion);
    const targetPos = position.clone().add(forward);
    targetRef.current.position.copy(targetPos);
    lightRef.current.target = targetRef.current;
  });

  return (
    <>
      <spotLight
        ref={lightRef}
        angle={0.4}
        penumbra={2}
        intensity={20}
        distance={100}
        color="#fffbe6"
        castShadow
      />
      <primitive object={targetRef.current} />
    </>
  );
}
