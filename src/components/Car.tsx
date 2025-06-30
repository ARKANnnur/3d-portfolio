import { useGLTF } from '@react-three/drei';
import { useEffect, memo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import {
  CuboidCollider,
  RapierRigidBody,
  RigidBody,
} from '@react-three/rapier';
// import { degToRad } from 'three/src/math/MathUtils.js';
import CustomText from './Custom-text';

// Definisikan interface props jika Anda menggunakan TypeScript
interface ModelProps {
  carPhysicsRef: React.RefObject<RapierRigidBody | null>;
  path: string;
  scale?: number | [number, number, number];
  logStats?: boolean;
  speed?: number; // Kecepatan maju/mundur (unit per detik)
  rotationSpeed?: number; // Kecepatan rotasi (radian per detik)
  maxSteerAngle?: number; // Sudut maksimal belokan (radian)
}

const ModelComponent = memo(function Model({
  carPhysicsRef,
  path,
  scale = 1,
  logStats = false,
  speed = 3, // Kecepatan dasar mobil (misalnya, 3 unit per detik)
  rotationSpeed = 2, // Kecepatan rotasi (misalnya, 2 radian per detik)
  maxSteerAngle = Math.PI / 6,
}: ModelProps) {
  // Gunakan useRef untuk status gerakan agar tidak memicu re-render
  const movement = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });

  // 1. Memuat model GLB
  const { scene, nodes } = useGLTF(path);
  const [showGravity, setShowGravity] = useState(0);
  const gravityTriggered = useRef(false);
  console.log(nodes);

  // Roda (Tires)
  const wheelFL = nodes.Wheel_FL_8 as THREE.Mesh;
  const wheelFR = nodes.Wheel_FR_21 as THREE.Mesh;
  // const wheelRL = nodes.Wheel_RL_19 as THREE.Mesh;
  // const wheelRR = nodes.Wheel_RR_23 as THREE.Mesh;
  // Pelek (Rims)
  const rimFL = nodes.rim_18 as THREE.Mesh;
  const rimFR = nodes.rim002_22 as THREE.Mesh;
  const rimRL = nodes.rim001_20 as THREE.Mesh;
  const rimRR = nodes.rim003_24 as THREE.Mesh;

  // fix position
  // wheelFL.position.set(0, 0, 0);
  // wheelFR.position.set(0, 0, 0);
  // wheelFL.position.y = 0.12;
  // wheelFR.position.y = 0.12;
  // wheelFR.rotation.x = degToRad(0);
  // wheelRL.position.y = 0.12;
  // wheelRR.position.y = 0.12;
  // rimFL.position.y = 0.12;
  // rimFR.position.y = 0.12;
  // rimRL.position.y = 0.12;
  // rimRR.position.y = 0.12;

  // Handle keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') movement.current.forward = true;
      if (e.key === 'ArrowDown') movement.current.backward = true;
      if (e.key === 'ArrowLeft') movement.current.left = true;
      if (e.key === 'ArrowRight') movement.current.right = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') movement.current.forward = false;
      if (e.key === 'ArrowDown') movement.current.backward = false;
      if (e.key === 'ArrowLeft') movement.current.left = false;
      if (e.key === 'ArrowRight') movement.current.right = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []); // Dependency array kosong, listener dipasang sekali

  // Update posisi dan rotasi mobil berdasarkan input keyboard
  useFrame((state, delta) => {
    if (!carPhysicsRef.current) return;
    // delta adalah waktu antar frame, penting untuk gerakan konsisten
    const zPos = Math.round(carPhysicsRef.current.translation().z);

    if (zPos === 44 && !gravityTriggered.current) {
      setShowGravity(5);
      gravityTriggered.current = true;
    } else if (zPos !== 44 && gravityTriggered.current) {
      // Reset jika ingin bisa trigger lagi
      gravityTriggered.current = false;
    }

    // console.log(carPhysicsRef.current.translation().z)
    const dt = Math.min(delta, 1 / 30);
    // const dt = Math.max(Math.min(delta, 1 / 30), 1 / 120);
    const carPhysics = carPhysicsRef.current;
    const currentSpeed = speed * dt * 10; // Kecepatan untuk frame ini
    const currentRotationSpeed = rotationSpeed * dt * 5; // Rotasi untuk frame ini
    // console.log(currentSpeed, delta)

    const rot = carPhysics.rotation();
    const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(rot);
    let currentSteerInfluence = 0;

    // Rotasi (Belok Kiri/Kanan) - Mengubah orientasi mobil
    if (movement.current.left) {
      // car.rotation.y += currentRotationSpeed;
      carPhysics.applyTorqueImpulse(
        new THREE.Vector3(0, currentRotationSpeed, 0),
        true
      );
      currentSteerInfluence = 1;
    }
    if (movement.current.right) {
      // car.rotation.y -= currentRotationSpeed;
      carPhysics.applyTorqueImpulse(
        new THREE.Vector3(0, -currentRotationSpeed, 0),
        true
      );
      currentSteerInfluence = -1;
    }
    // Batasan rotasi bisa ditambahkan di sini jika perlu, misal:
    // car.rotation.y = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, car.rotation.y)); // Batasi belokan +/- 90 derajat dari arah awal

    const targetSteerAngle = maxSteerAngle * currentSteerInfluence;
    const steerSmoothness = 0.15;

    // Steering hanya untuk BAN DEPAN (Wheel_FL_8 dan Wheel_FR_21)
    if (wheelFL) {
      wheelFL.rotation.y +=
        (targetSteerAngle - wheelFL.rotation.y) * steerSmoothness;
    }
    if (wheelFR) {
      wheelFR.rotation.y +=
        (targetSteerAngle - wheelFR.rotation.y) * steerSmoothness;
    }

    // Gerakan Maju/Mundur - Bergerak sepanjang sumbu Z lokal mobil
    // Ini akan membuat mobil bergerak ke arah yang ia hadapi.
    if (movement.current.forward) {
      // car.translateZ(currentSpeed);
      carPhysics.applyImpulse(dir.multiplyScalar(currentSpeed), true);
      rimFL.rotation.x += currentRotationSpeed;
      rimFR.rotation.x += currentRotationSpeed;
      rimRL.rotation.x += currentRotationSpeed;
      rimRR.rotation.x += currentRotationSpeed;
    }
    if (movement.current.backward) {
      const backwardMove = -currentSpeed * 1;
      // car.translateZ(backwardMove); // Mundur lebih lambat
      carPhysics.applyImpulse(dir.multiplyScalar(backwardMove), true);
      rimFL.rotation.x -= backwardMove;
      rimFR.rotation.x -= backwardMove;
      rimRL.rotation.x -= backwardMove;
      rimRR.rotation.x -= backwardMove;
    }
  });

  // 2. useEffect untuk setup model
  useEffect(() => {
    if (scene) {
      scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.computeBoundingSphere();
          const processMaterial = (
            material: THREE.Material | THREE.Material[]
          ) => {
            if (Array.isArray(material)) {
              material.forEach((mat) => {
                if (mat instanceof THREE.Material) mat.side = THREE.FrontSide;
              });
            } else if (material instanceof THREE.Material) {
              material.side = THREE.FrontSide;
            }
          };
          processMaterial(child.material);
          child.frustumCulled = true;
        }
        // if (child.name.includes('Wheel'))
        //   console.log(`Nama: ${child.name}, Tipe: ${child.type}`, child);
      });
      // console.log(nodes);

      if (logStats) {
        let totalVertices = 0;
        let totalTriangles = 0;
        scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            const geometry = child.geometry;
            if (geometry?.attributes.position) {
              totalVertices += geometry.attributes.position.count;
              totalTriangles += geometry.index
                ? geometry.index.count / 3
                : geometry.attributes.position.count / 3;
            }
          }
        });
        console.log(`Model Statistics (${path}):
            Total Vertices: ${totalVertices}
            Total Triangles: ${totalTriangles}
            Performance Impact: ${
              totalTriangles > 50000
                ? 'High'
                : totalTriangles > 20000
                ? 'Medium'
                : 'Low'
            }
          `);
      }
    }

    return () => {
      if (scene) {
        scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.geometry.dispose();
            const disposeMaterial = (
              material: THREE.Material | THREE.Material[]
            ) => {
              if (Array.isArray(material)) {
                material.forEach((mat) => {
                  if (mat instanceof THREE.Material) {
                    mat.dispose();
                  }
                });
              } else if (material instanceof THREE.Material) {
                material.dispose();
              }
            };
            disposeMaterial(child.material);
          }
        });
      }
      // Tidak ada lagi useGLTF.clear(path) kecuali Anda yakin membutuhkannya.
    };
  }, [scene, path, logStats, nodes]);

  // 3. Merender model
  return (
    <>
      <RigidBody
        ref={carPhysicsRef}
        mass={4}
        friction={1.5} // Grip yang baik
        restitution={0.2} // Tidak terlalu memantul
        position={[0, 0.5, 45]}
        linearDamping={2} // Mencegah sliding berlebihan
        angularDamping={3} // Menstabilkan dari putaran liar
        enabledRotations={[false, true, false]} // TIDAK AKAN TERGULING
        dominanceGroup={5}
        colliders={false}
      >
        <primitive object={scene} scale={scale} rotation={[0, Math.PI, 0]} />;
        <CuboidCollider args={[0.6, 0.5, 1.1]} position={[0, 0.5, 0.1]} />
      </RigidBody>
      <CustomText
        text={`ARTCODE`}
        position={[1, 10, 30]}
        spacing={2}
        gravity={showGravity}
      />
    </>
  );
});

export { ModelComponent as Car };
