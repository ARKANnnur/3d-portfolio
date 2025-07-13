import { Text3D } from '@react-three/drei';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { useFrame } from '@react-three/fiber';
import { RapierRigidBody } from '@react-three/rapier';

export function HangingText({
  char = 'A',
  position,
  carPosition,
  rotation = { x: 0, y: 0, z: 0 },
  bottomPosition = 'top',
  trigger,
}: {
  char: string;
  position: { x: number; y: number; z: number };
  rotation?: { x: number; y: number; z: number };
  carPosition: React.RefObject<RapierRigidBody | null>;
  bottomPosition?: 'top' | 'bottom' | undefined;
  trigger?: number;
}) {
  const textRef = useRef<THREE.Mesh>(null);
  const lineRef = useRef<THREE.Line | null>(null);
  const animationTriggered = useRef(false);
  const line = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const material = new THREE.LineBasicMaterial({
      color: 'black',
      linewidth: 5,
    });
    return new THREE.Line(geometry, material);
  }, []);

  const basePosition = useRef(
    new THREE.Vector3(position.x, position.y, position.z)
  ); // anchor base

  const anchorY = 15;

  const startHangingAnimations = () => {
    const mesh = textRef.current;
    if (!mesh) return;

    // Hentikan animasi sebelumnya untuk menghindari tumpukan
    gsap.killTweensOf(mesh.position);
    gsap.killTweensOf(mesh.rotation);

    // Animasi mengapung (y), berputar (z), dan bergoyang (x, z)
    gsap.to(mesh.position, {
      y: '+=1.0',
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
    gsap.to(mesh.rotation, {
      z: '+=0.1',
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
    gsap.to(mesh.position, {
      x: '+=1.6',
      z: '+=1.5',
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  };

  useFrame(() => {
    if (!carPosition.current || !textRef.current || !lineRef.current) return;
    const mesh = textRef.current;
    const line = lineRef.current;

    mesh.geometry.computeBoundingBox();
    const box = mesh.geometry.boundingBox!;
    const topY = box.max.y;
    const centerX = box.min.x + (box.max.x - box.min.x) / 2;

    // === SOLUSI DENGAN ROTATION ===
    // 1. Dapatkan posisi anchor point dalam koordinat lokal
    const localAnchorPoint = new THREE.Vector3(
      centerX,
      bottomPosition === 'top' ? topY : box.min.y + 0.1,
      0
    );

    // 2. Terapkan rotasi pada anchor point
    const eulerRotation = new THREE.Euler(
      (rotation?.x * Math.PI) / 180 || 0,
      (rotation?.y * Math.PI) / 180 || 0,
      (rotation?.z * Math.PI) / 180 || 0
    );

    // Buat matrix rotasi dari euler
    const rotationMatrix = new THREE.Matrix4().makeRotationFromEuler(
      eulerRotation
    );

    // Transformasi anchor point dengan rotasi
    const rotatedAnchorPoint = localAnchorPoint
      .clone()
      .applyMatrix4(rotationMatrix);

    // 3. Dapatkan posisi dunia dan tambahkan offset yang sudah dirotasi
    const bottom = new THREE.Vector3();
    mesh.getWorldPosition(bottom);
    bottom.add(rotatedAnchorPoint);

    const top = new THREE.Vector3(bottom.x, anchorY, bottom.z);
    line.geometry.setFromPoints([bottom, top]);
    line.geometry.attributes.position.needsUpdate = true;

    // === TAMBAHAN: Pastikan line selalu visible ===
    line.visible = true;

    // === TAMBAHAN: Force geometry update ===
    line.geometry.computeBoundingBox();
    line.geometry.computeBoundingSphere();

    const zPos = Math.round(carPosition.current.translation().z);

    // --- SOLUSI 2: UBAH KONDISI & AKSI ---
    // Periksa apakah mobil di posisi 40 DAN animasi belum pernah dijalankan
    if (zPos === trigger && !animationTriggered.current) {
      // Set flag menjadi true agar tidak menjalankan ini lagi
      animationTriggered.current = true;

      // console.log('Memicu animasi perpindahan teks!');

      // Hentikan animasi goyangan 'y' yang sedang berjalan agar tidak konflik
      gsap.killTweensOf(textRef.current.position, 'y');

      // Ganti .set() dengan animasi GSAP yang mulus
      gsap.to(textRef.current.position, {
        y: 3,
        duration: 1.5,
        ease: 'power2.inOut',
        onComplete: () => {
          // Setelah selesai, mulai lagi animasi goyangan dari posisi baru
          startHangingAnimations();
        },
      });
    }

    // console.log(zPos);
  });

  const eulerRotation = new THREE.Euler(
    (rotation?.x * Math.PI) / 180,
    (rotation?.y * Math.PI) / 180,
    (rotation?.z * Math.PI) / 180
  );

  return (
    <>
      <primitive object={line} ref={lineRef} />

      <Text3D
        font="/font/Sub.json"
        ref={textRef}
        size={1.4}
        height={0.4}
        position={basePosition.current.toArray()}
        rotation={eulerRotation}
      >
        {char}
        <meshNormalMaterial />
      </Text3D>
    </>
  );
}
