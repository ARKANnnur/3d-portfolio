import { useGLTF } from '@react-three/drei';
import { RigidBody } from '@react-three/rapier';
import { useMemo } from 'react';
import * as THREE from 'three';

const rockPosition = [
  [-5, 0, 40],
  [10, 0, 40],
  // [-5, 0, 40],
  // [-5, 0, 35],
  // [-5, 0, 30],
];
const rock2 = [
  {
    path: 'small-rock.glb',
    position: [5, 0, 15],
    scale: 2,
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'round-rock.glb',
    position: [15, -1, -20],
    scale: 1.5,
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'tombstone.glb',
    position: [10, 0, 0],
    scale: 0.5,
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
];
const tree = [
  {
    path: 'tree.glb',
    position: [13, -1, 35],
    scale: 0.8,
    rotation: { x: 0, y: 90, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'my-tree2.glb',
    position: [13, -2, 33],
    scale: 0.8,
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'my-tree2.glb',
    position: [3, -2, 22],
    scale: 0.8,
    rotation: { x: 0, y: -60, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'my-tree3.glb',
    position: [-13, -1, 35],
    scale: 0.4,
    rotation: { x: 0, y: 30, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'my-tree.glb',
    position: [-8, -1, 25],
    scale: 0.8,
    rotation: { x: 0, y: 90, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'my-tree2.glb',
    position: [-20, -1.5, 25],
    scale: 0.8,
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'my-tree2.glb', // deket batu gede
    position: [20, -1.5, 10],
    scale: 0.8,
    rotation: { x: 0, y: 120, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'my-big-tree.glb', // deket batu gede
    position: [6, 0, 0],
    scale: [0.2, 0.15, 0.2],
    rotation: { x: 0, y: 120, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'my-big-tree.glb', // deket batu gede
    position: [10, 0, 20],
    scale: [0.08, 0.08, 0.08],
    rotation: { x: 0, y: 120, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'tree.glb', // deket batu gede
    position: [-6, -1.5, 6],
    scale: [0.8, 1, 1],
    rotation: { x: 0, y: -60, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'my-big-tree.glb', // otw ke project
    position: [-6, 0, 0],
    scale: [0.08, 0.08, 0.08],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'my-big-tree.glb', // otw ke project
    position: [-12, 0, -2],
    scale: [0.08, 0.08, 0.08],
    rotation: { x: 0, y: 60, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'my-big-tree.glb', // otw ke project
    position: [-20, 0, -2],
    scale: [0.08, 0.08, 0.08],
    rotation: { x: 0, y: 60, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'my-big-tree.glb', // otw ke project
    position: [-28, 0, -2],
    scale: [0.08, 0.08, 0.08],
    rotation: { x: 0, y: 60, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'my-big-tree.glb', // otw ke project
    position: [-20, 0, 20],
    scale: [0.08, 0.08, 0.08],
    rotation: { x: 0, y: 60, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'my-big-tree.glb', // otw ke project
    position: [-30, 0, 20],
    scale: [0.08, 0.08, 0.08],
    rotation: { x: 0, y: 60, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'my-big-tree.glb', // otw ke project
    position: [-40, 0, 20],
    scale: [0.08, 0.08, 0.08],
    rotation: { x: 0, y: 60, z: 0 },
    rigid: 'fixed',
  },
];

const bush = [
  {
    path: 'bush-1.glb',
    position: [10, -0.1, 22],
    scale: 0.8,
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-2.glb',
    position: [12, -0.1, 24],
    scale: 1,
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-1.glb',
    position: [6.5, -0.2, 30],
    scale: 0.8,
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-1.glb',
    position: [-10, -0.2, 23],
    scale: [1, 0.8, 1],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-1.glb',
    position: [-10, -0.2, 15],
    scale: [1, 0.8, 1],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-2.glb',
    position: [-12, -0.2, 23],
    scale: [1, 0.8, 1],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-2.glb', // deket batu gede
    position: [10, -0.2, 3],
    scale: 0.8,
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-1.glb', // deket batu gede
    position: [12, -0.2, 1],
    scale: 0.8,
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-1.glb', // deket batu gede
    position: [10, -0.2, 14],
    scale: [1.2, 0.6, 1],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-1.glb', // otw project
    position: [-10, -0.2, -7.5],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-1.glb', // otw project Kanan
    position: [-15, -0.2, -7],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-1.glb', // otw project Kanan
    position: [-20, -0.2, -7.5],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-1.glb', // otw project Kanan
    position: [-25, -0.2, -7],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
    {
    path: 'bush-1.glb', // otw project
    position: [-15, -0.2, 10.5],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-1.glb', // otw project
    position: [-20, -0.2, 10],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-1.glb', // otw project
    position: [-25, -0.2, 10.5],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-1.glb', // otw project
    position: [-30, -0.2, 10],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-1.glb', // otw project
    position: [-35, -0.2, 10.5],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-1.glb', // otw project
    position: [-40, -0.2, 10],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
  {
    path: 'bush-1.glb', // otw project
    position: [-45, -0.2, 10.5],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
    rigid: 'fixed',
  },
];

export default function MapGeo() {
  return (
    <>
      {/* Rock */}
      {rockPosition.map((position, index) => (
        <Model
          key={index}
          path="rock/rock.glb"
          position={position}
          rotation={{ x: 0, y: 90, z: 0 }}
        />
      ))}
      <Model
        path="rock/big-rock.glb"
        position={[5, 0, 10]}
        scale={[3, 0.7, 2]}
        rotation={{ x: 0, y: 120, z: 0 }}
      />
      {rock2.map((item, index) => (
        <Model
          key={index}
          path={`rock/${item.path}`}
          position={item.position}
          scale={item.scale}
          rotation={item.rotation}
          rigid={item.rigid}
        />
      ))}
      {/* Rock */}

      {/* Tree */}
      {tree.map((item, index) => (
        <Model
          key={index}
          path={`tree/${item.path}`}
          position={item.position}
          scale={item.scale}
          rotation={item.rotation}
          rigid={item.rigid}
        />
      ))}

      {/* Tree */}

      {/* Bush */}

      {bush.map((item, index) => (
        <Model
          key={index}
          path={`bush/${item.path}`}
          position={item.position}
          scale={item.scale}
          rotation={item.rotation}
          rigid={item.rigid}
        />
      ))}

      {/* Bush */}
    </>
  );
}

function Model({
  children,
  path = '',
  scale = 1,
  position = [0, 0, 0],
  name = 'model',
  rotation = { x: 0, y: 0, z: 0 },
  rigid = 'auto',
}: {
  children?: React.ReactNode;
  path?: string;
  scale?: number | [number, number, number] | Array<number>;
  position?: [number, number, number] | Array<number>;
  name?: string;
  rotation?: { x: number; y: number; z: number };
  rigid?: 'custom' | 'auto' | 'fixed' | string;
}) {
  const model = useGLTF(`/3d-model/${path}`);
  const clonedScene = useMemo(() => model.scene.clone(true), [model.scene]);
  const eulerRotation = new THREE.Euler(
    (rotation?.x * Math.PI) / 180,
    (rotation?.y * Math.PI) / 180,
    (rotation?.z * Math.PI) / 180
  );
  return (
    <>
      {rigid === 'fixed' ? (
        <primitive
          object={clonedScene}
          scale={scale}
          rotation={eulerRotation}
          position={position}
        />
      ) : rigid === 'auto' ? (
        <RigidBody type="fixed" colliders="cuboid" name={name}>
          <primitive
            object={clonedScene}
            scale={scale}
            rotation={eulerRotation}
            position={position}
          />
        </RigidBody>
      ) : (
        <RigidBody type="fixed" colliders={false} name={name}>
          <primitive
            object={clonedScene}
            scale={scale}
            rotation={eulerRotation}
            position={position}
          />
          {children}
        </RigidBody>
      )}
    </>
  );
}

useGLTF.preload('/3d-model/rock/rock.glb');
