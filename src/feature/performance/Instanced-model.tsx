import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import { RigidBody, CuboidCollider } from '@react-three/rapier';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';

interface InstanceData {
  position: [number, number, number] | Array<number>;
  scale: number | [number, number, number] | Array<number>;
  rotation: { x: number; y: number; z: number };
}

interface InstancedModelProps {
  path: string; // Path ke file GLTF
  instances: InstanceData[]; // Data untuk setiap instance
  colliderSize?: [number, number, number]; // Ukuran collider (opsional)
  useCollider?: boolean; // Apakah menggunakan collider (default false)
  positionCollider?: [number, number, number]
}

export default function InstancedModel({
  path,
  instances,
  colliderSize = [0.5, 1, 0.5],
  useCollider = false,
  positionCollider,
}: InstancedModelProps) {
  const { scene } = useGLTF(`/3d-model/${path}`);
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = instances.length;

  // Ambil mesh pertama dari GLTF (asumsi sudah di-merge di Blender)
  const { geometry, material } = useMemo(() => {
    let geom: THREE.BufferGeometry | null = null;
    let mat: THREE.Material | null = null;
    scene.traverse((child) => {
      // if (child instanceof THREE.Mesh) {
      //   console.log(
      //     'Mesh:',
      //     child.name,
      //     'Material:',
      //     child.material.name || child.material.type
      //   );
      // }
      if (child instanceof THREE.Mesh && !geom) {
        geom = child.geometry.clone();
        if (geom) {
          geom.applyMatrix4(child.matrixWorld); // Terapkan transformasi lokal
        }
        mat = child.material.clone();
      }
    });
    if (!geom || !mat) {
      console.error(`No mesh found in GLTF model: ${path}`);
      return {
        geometry: new THREE.BoxGeometry(0.1, 0.1, 0.1),
        material: new THREE.MeshStandardMaterial(),
      };
    }
    // console.log(`Loaded GLTF: ${path}, using first mesh`);
    return { geometry: geom, material: mat };
  }, [scene, path]);

  // Update transformasi setiap frame
  useFrame(() => {
    if (!meshRef.current) return;
    const dummy = new THREE.Object3D();
    instances.forEach((instance, i) => {
      const { position, scale, rotation } = instance;
      dummy.position.set(position[0], position[1], position[2]);
      dummy.scale.set(
        Array.isArray(scale) ? scale[0] : scale,
        Array.isArray(scale) ? scale[1] : scale,
        Array.isArray(scale) ? scale[2] : scale
      );
      dummy.rotation.set(
        (rotation.x * Math.PI) / 180,
        (rotation.y * Math.PI) / 180,
        (rotation.z * Math.PI) / 180
      );
      dummy.updateMatrix();
      if (meshRef.current) {
        meshRef.current.setMatrixAt(i, dummy.matrix);
      }
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      {/* Render instanced mesh */}
      <instancedMesh ref={meshRef} args={[geometry, material, count]} />
      {/* Collider (opsional) */}
      {useCollider &&
        instances.map((instance, index) => (
          <RigidBody
            key={index}
            type="fixed"
            colliders={false}
            position={instance.position as [number, number, number]}
          >
            <CuboidCollider args={colliderSize} position={positionCollider}/>
          </RigidBody>
        ))}
    </>
  );
}
