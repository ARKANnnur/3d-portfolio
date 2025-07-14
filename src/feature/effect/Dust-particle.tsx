import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import { RapierRigidBody } from '@react-three/rapier';

export default function DustParticles({
  target,
  enableLogging = false,
}: {
  target: React.RefObject<RapierRigidBody | null>;
  enableLogging?: boolean;
}) {
  const count = 60; // Jumlah partikel per ban
  const meshRefLeft = useRef<THREE.InstancedMesh>(null); // Partikel ban kiri
  const meshRefRight = useRef<THREE.InstancedMesh>(null); // Partikel ban kanan
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const positionsLeft = useRef<Array<[number, number, number]>>(
    Array.from({ length: count }, () => [0, 0, 0])
  );
  const positionsRight = useRef<Array<[number, number, number]>>(
    Array.from({ length: count }, () => [0, 0, 0])
  );
  const lastLogTime = useRef(0);
  const lastCarPos = useRef({ x: 0, y: 0, z: 0 });

  useFrame((state) => {
    const now = state.clock.elapsedTime;
    if (!target.current) return;
    const currentSpeed = target.current.linvel(); // Dapatkan velocity
    const isMoving =
      Math.abs(currentSpeed.x) > 0.1 || Math.abs(currentSpeed.z) > 0.1;

    if (!isMoving) return;

    const carPos = target.current.translation();
    const rotationQuat = target.current.rotation();

    // Konversi quaternion ke Euler (hanya ambil Y untuk arah mobil)
    const euler = new THREE.Euler().setFromQuaternion(
      new THREE.Quaternion(
        rotationQuat.x,
        rotationQuat.y,
        rotationQuat.z,
        rotationQuat.w
      ),
      'XYZ'
    );
    const yawDeg = ((THREE.MathUtils.radToDeg(euler.y) % 360) + 360) % 360; // Normalisasi 0-360

    // Log jika posisi berubah signifikan
    if (
      enableLogging &&
      now - lastLogTime.current > 1 &&
      (Math.abs(carPos.x - lastCarPos.current.x) > 0.1 ||
        Math.abs(carPos.y - lastCarPos.current.y) > 0.1 ||
        Math.abs(carPos.z - lastCarPos.current.z) > 0.1)
    ) {
      console.log('Position:', carPos);
      console.log('Yaw (deg):', yawDeg); // Hanya log yaw (sumbu Y)
      lastLogTime.current = now;
      lastCarPos.current = { ...carPos };
    }

    // Hitung offset ban kiri dan kanan (lebar mobil 1.2m)
    const offsetX = 0.5; // Setengah lebar mobil
    const carMatrix = new THREE.Matrix4().makeRotationFromQuaternion(
      new THREE.Quaternion(
        rotationQuat.x,
        rotationQuat.y,
        rotationQuat.z,
        rotationQuat.w
      )
    );
    const offsetLeftLocal = new THREE.Vector3(-offsetX, 0, 0.8); // Ban kiri, z=2 untuk belakang mobil
    const offsetRightLocal = new THREE.Vector3(offsetX, 0, 0.8); // Ban kanan
    const offsetLeftWorld = offsetLeftLocal.clone().applyMatrix4(carMatrix);
    const offsetRightWorld = offsetRightLocal.clone().applyMatrix4(carMatrix);

    // Posisi world untuk partikel
    const posLeft: [number, number, number] = [
      carPos.x + offsetLeftWorld.x,
      carPos.y + offsetLeftWorld.y,
      carPos.z + offsetLeftWorld.z,
    ];
    const posRight: [number, number, number] = [
      carPos.x + offsetRightWorld.x,
      carPos.y + offsetRightWorld.y,
      carPos.z + offsetRightWorld.z,
    ];

    // Geser array posisi
    for (let i = count - 1; i > 0; i--) {
      positionsLeft.current[i] = [...positionsLeft.current[i - 1]];
      positionsRight.current[i] = [...positionsRight.current[i - 1]];
    }

    // Tambahkan posisi baru untuk ban kiri dan kanan
    positionsLeft.current[0] = posLeft;
    positionsRight.current[0] = posRight;

    // Update instance mesh untuk ban kiri
    for (let i = 0; i < count; i++) {
      const [x, y, z] = positionsLeft.current[i];
      dummy.position.set(x, y, z);
      dummy.scale.setScalar(0.3 * (1 - i / count));
      dummy.updateMatrix();
      meshRefLeft.current?.setMatrixAt(i, dummy.matrix);
    }
    if (meshRefLeft.current) {
      meshRefLeft.current.instanceMatrix.needsUpdate = true;
    }

    // Update instance mesh untuk ban kanan
    for (let i = 0; i < count; i++) {
      const [x, y, z] = positionsRight.current[i];
      dummy.position.set(x, y, z);
      dummy.scale.setScalar(0.3 * (1 - i / count));
      dummy.updateMatrix();
      meshRefRight.current?.setMatrixAt(i, dummy.matrix);
    }
    if (meshRefRight.current) {
      meshRefRight.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      <instancedMesh ref={meshRefLeft} args={[undefined, undefined, count]}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial color="gray" transparent opacity={0.1} />
      </instancedMesh>
      <instancedMesh ref={meshRefRight} args={[undefined, undefined, count]}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial color="gray" transparent opacity={0.1} />
      </instancedMesh>
    </>
  );
}
