import { useGLTF } from '@react-three/drei';
import { CuboidCollider, RigidBody } from '@react-three/rapier';
import { useMemo } from 'react';
import * as THREE from 'three';
import InstancedModel from '../performance/Instanced-model';
import FakeLampLight from '../effect/Fake-light';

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

// Data untuk bush-1.glb (13 instance)
const bush1Instances = [
  // Kanan
  { position: [23, -0.2, 15], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [12, -0.2, 15.5], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  {
    position: [9.5, -0.2, -7],
    scale: [1, 0.8, 1],
    rotation: { x: 0, y: 0, z: 0 },
  },
  // Kiri
  {
    position: [-20, -0.2, 18],
    scale: 1,
    rotation: { x: 0, y: 0, z: 0 },
  },
  { position: [-10, -0.2, 11], scale: 0.8, rotation: { x: 0, y: 0, z: 0 } },
  {
    position: [-18, -0.2, 12],
    scale: 1,
    rotation: { x: 0, y: 0, z: 0 },
  },
  // Kiri ke project
  {
    position: [-10, -0.2, 3],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
  },
  {
    position: [-20, -0.2, 3],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
  },
  {
    position: [-30, -0.2, 3],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
  },

  // Kanan ke Project
  {
    position: [-10, -0.2, -12],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
  },
  {
    position: [-20, -0.2, -12],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
  },
];

// Data untuk shady-tree.glb (6 instance)
const shadyTreeInstances = [
  { position: [11, -0.2, 23], scale: 1.5, rotation: { x: 0, y: 90, z: 0 } },
  { position: [10, -0.2, 25], scale: 1.2, rotation: { x: 0, y: 0, z: 0 } },
  { position: [0, -0.2, 25], scale: 1.2, rotation: { x: 0, y: 90, z: 0 } },
  { position: [-13, -0.2, 20], scale: 1.5, rotation: { x: 0, y: 0, z: 0 } },
  { position: [8, -0.2, -10], scale: 1.4, rotation: { x: 0, y: -60, z: 0 } },
  { position: [-50, -0.5, 5], scale: 1.5, rotation: { x: 0, y: 30, z: 0 } },
];

// Data untuk my-big-tree.glb (7 instance)
const bigTreeInstances = [
  // deket batu
  {
    position: [22, 0, -12],
    scale: [0.2, 0.15, 0.2],
    rotation: { x: 0, y: 120, z: 0 },
  },
  {
    position: [15, 0, 4],
    scale: [0.08, 0.08, 0.08],
    rotation: { x: 0, y: 120, z: 0 },
  },
  // kanan ke porject
  {
    position: [-5, 0, 4],
    scale: [0.08, 0.08, 0.08],
    rotation: { x: 0, y: 60, z: 0 },
  },
  {
    position: [-13, 0, 4],
    scale: [0.08, 0.08, 0.08],
    rotation: { x: 0, y: 60, z: 0 },
  },
  {
    position: [-21, 0, 4],
    scale: [0.08, 0.08, 0.08],
    rotation: { x: 0, y: 60, z: 0 },
  },
  {
    position: [-10, 0, 24],
    scale: [0.08, 0.08, 0.08],
    rotation: { x: 0, y: 60, z: 0 },
  },
  {
    position: [-18, 0, 24],
    scale: [0.08, 0.08, 0.08],
    rotation: { x: 0, y: 60, z: 0 },
  },
];

// Data untuk my-tree-2.glb (4 instance)
const myTree2Instances = [
  { position: [20, -2, 28], scale: 0.8, rotation: { x: 0, y: 60, z: 0 } },
  { position: [12, -2, 28], scale: 0.8, rotation: { x: 0, y: 60, z: 0 } },
  { position: [-63, -2, 35], scale: 0.8, rotation: { x: 0, y: -60, z: 0 } },
  { position: [-70, -2, 35], scale: 0.8, rotation: { x: 0, y: -60, z: 0 } },
];

// Data untuk my-tree.glb (3 instance)
const myTreeInstances = [
  { position: [-13, -1.5, 76], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [68, -1.5, 30], scale: 1, rotation: { x: 0, y: 90, z: 0 } },
  {
    position: [14, -1.5, 70],
    scale: 1,
    rotation: { x: 0, y: 0, z: 0 },
  },
];

// Data untuk bush-2.glb (7 instance)
const bush2Instances = [
  { position: [12, -0.1, 16], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  {
    position: [-20, -0.2, 18],
    scale: [1, 0.8, 1],
    rotation: { x: 0, y: 30, z: 0 },
  },
  { position: [5, -0.2, 12.5], scale: 0.8, rotation: { x: 0, y: 60, z: 0 } },
  // Kiri ke Project
  {
    position: [-15, -0.2, 6],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
  },
  {
    position: [-25, -0.2, 6],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
  },
  // Kanan ke Project
  {
    position: [-15, -0.2, -8.6],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
  },
  {
    position: [-25, -0.2, -8.6],
    scale: [2, 1, 1],
    rotation: { x: 0, y: 0, z: 0 },
  },
];

const pillarInstances = [
  { position: [-30, 0, -10], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [-30, 0, -20], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [-20, 0, -10], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [-20, 0, -20], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [-14, 0, -12], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [-10, 0, -15], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [-18, 0, -26], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [-12, 0, -30], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [-5, 0, -30], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [0, 0, -25], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [0, 0, -12], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [10, 0, -12], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [10, 0, -25], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [20, 0, -12], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
  { position: [20, 0, -25], scale: 1, rotation: { x: 0, y: 0, z: 0 } },
];

export default function MapGeo({ isDark }: { isDark: boolean }) {
  return (
    <>
      {/* Items */}
      <Model
        path="items/gate.glb" // Gate
        name="gate"
        position={[9, 0, 40]}
        scale={[1, 1, 1.4]}
        rotation={{ x: 0, y: 90, z: 0 }}
        rigid="custom"
      >
        <CuboidCollider args={[1, 0.01, 0.4]} position={[-5, 0, 0]} />
        <CuboidCollider args={[1, 0.01, 0.4]} position={[-12.7, 0, 0]} />
      </Model>
      <Model
        path="items/box.glb" // Box
        name="box"
        position={[10, 0, 53]}
        scale={[2, 2, 2]}
        rotation={{ x: 0, y: 0, z: 0 }}
        rigid="fixed"
      />
      <Model
        path="items/broketree.glb" // Broke Tree
        name="broketree"
        position={[-10, -0.1, 42]}
        scale={[2, 2, 2]}
        rotation={{ x: 0, y: 0, z: 0 }}
        rigid="fixed"
      />
      <Model
        path="items/broketree.glb" // Broke Tree
        name="broketree"
        position={[-23, -0.1, 25]}
        scale={[2, 2, 2]}
        rotation={{ x: 0, y: 60, z: 0 }}
        rigid="fixed"
      />
      <Model
        path="items/petunjuk.glb" // petunjuk
        name="petunjuk"
        position={[-10, 0, 1]}
        scale={1}
        rotation={{ x: 0, y: -90, z: 0 }}
        rigid="fixed"
      />
      <Model
        path="items/petunjuk.glb" // petunjuk
        name="petunjuk"
        position={[-30, 0, 15]}
        scale={1}
        rotation={{ x: 0, y: 90, z: 0 }}
        rigid="fixed"
      />

      {/* Items */}

      {/* Rock */}
      <Model
        path="rock/rock.glb"
        position={[-5, 0, 40]}
        rotation={{ x: 0, y: 90, z: 0 }}
        rigid="custom"
      >
        <CuboidCollider args={[3, 0.01, 1.8]} position={[-2, 0, 0]} />
      </Model>
      <Model
        path="rock/rock.glb"
        position={[10, 0, 40]}
        rotation={{ x: 0, y: 90, z: 0 }}
        rigid="custom"
      >
        <CuboidCollider args={[3, 0.01, 1.8]} position={[-2, 0, -0.1]} />
      </Model>

      <Model
        path="rock/big-rock.glb"
        position={[5, 0, 10]}
        scale={[3, 0.7, 2]}
        rotation={{ x: 0, y: 120, z: 0 }}
        rigid="custom"
      >
        <CuboidCollider
          args={[0.2, 0.01, 12]}
          position={[7.5, 0, 0]}
          rotation={[0, 0.6, 0]}
        />
      </Model>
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

      {/* Lamp */}
      {isDark && (
        <>
          <FakeLampLight position={[-45, 0, 4.7]} />
          <FakeLampLight position={[-45, 0, -5.1]} />
          <FakeLampLight position={[-30, 0, 4.7]} />
          <FakeLampLight position={[-30, 0, -5.1]} />
        </>
      )}
      <Model
        path="items/lamp-1.glb" // lamp
        name="lamp"
        position={[-45, 0, -24.8]}
        scale={1}
        rotation={{ x: 0, y: 0, z: 0 }}
        rigid="custom"
      >
        <CuboidCollider args={[0.2, 0.01, 0.2]} position={[0, 0.1, 19.75]} />
      </Model>
      <Model
        path="items/lamp-1.glb" // lamp
        name="lamp"
        position={[-45, 0, -15]}
        scale={1}
        rotation={{ x: 0, y: 0, z: 0 }}
        rigid="custom"
      >
        <CuboidCollider args={[0.2, 0.01, 0.2]} position={[0, 0.1, 19.75]} />
      </Model>
      <Model
        path="items/lamp-1.glb" // lamp
        name="lamp"
        position={[-30, 0, -24.8]}
        scale={1}
        rotation={{ x: 0, y: 0, z: 0 }}
        rigid="custom"
      >
        <CuboidCollider args={[0.2, 0.01, 0.2]} position={[0, 0.1, 19.75]} />
      </Model>
      <Model
        path="items/lamp-1.glb" // lamp
        name="lamp"
        position={[-30, 0, -15]}
        scale={1}
        rotation={{ x: 0, y: 0, z: 0 }}
        rigid="custom"
      >
        <CuboidCollider args={[0.2, 0.01, 0.2]} position={[0, 0.1, 19.75]} />
      </Model>
      {/* Lamp */}

      {/* Instanced Models */}
      <InstancedModel
        path="bush/bush-1.glb"
        instances={bush1Instances}
        // colliderSize={[0.6, 0.5, 0.6]}
        useCollider={false}
      />
      <InstancedModel
        path="tree/shady-tree.glb"
        instances={shadyTreeInstances}
        // colliderSize={[0.4, 2, 0.4]}
        useCollider={false}
      />
      <InstancedModel
        path="tree/my-big-tree.glb"
        instances={bigTreeInstances}
        // colliderSize={[0.4, 2, 0.4]}
        useCollider={false}
      />
      <InstancedModel
        path="tree/my-tree-2.glb"
        instances={myTree2Instances}
        // colliderSize={[0.4, 2, 0.4]}
        useCollider={false}
      />
      <InstancedModel
        path="tree/my-tree.glb"
        instances={myTreeInstances}
        // colliderSize={[0.4, 2, 0.4]}
        useCollider={false}
      />
      <InstancedModel
        path="bush/bush-2.glb"
        instances={bush2Instances}
        // colliderSize={[0.6, 0.5, 0.6]}
        useCollider={false}
      />

      {/* Obstacle */}
      <InstancedModel
        path="items/pillar.glb"
        instances={pillarInstances}
        colliderSize={[0.8, 0.01, 0.8]}
        positionCollider={[0, 0, -16.35]}
        useCollider={true}
      />
      <Model
        path="items/ancient-1.glb"
        position={[35, 0, 15]}
        rotation={{ x: 0, y: 0, z: 0 }}
        rigid="custom"
      >
        <CuboidCollider args={[10, 0.01, 10]} position={[0, 0, -50]} />
      </Model>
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
        <RigidBody
          type="fixed"
          colliders={false}
          name={name}
          position={position as [number, number, number]}
        >
          <primitive
            object={clonedScene}
            scale={scale}
            rotation={eulerRotation}
          />
          {children}
        </RigidBody>
      )}
    </>
  );
}

useGLTF.preload('/3d-model/player/car.glb');
useGLTF.preload('/3d-model/tree/shady-tree.glb');
useGLTF.preload('/3d-model/tree/my-big-tree.glb');
useGLTF.preload('/3d-model/bush/bush-1.glb');
useGLTF.preload('/3d-model/bush/bush-2.glb');
useGLTF.preload('/3d-model/tree/my-tree.glb');
useGLTF.preload('/3d-model/tree/my-tree-2.glb');
useGLTF.preload('/3d-model/rock/rock.glb');
useGLTF.preload('/3d-model/items/gate.glb');
useGLTF.preload('/3d-model/items/lamp-1.glb');
// useGLTF.preload('/3d-model/items/box.glb');
// useGLTF.preload('/3d-model/items/broketree.glb');
// useGLTF.preload('/3d-model/items/petunjuk.glb');
// useGLTF.preload('/3d-model/rock/small-rock.glb');
// useGLTF.preload('/3d-model/rock/round-rock.glb');
// useGLTF.preload('/3d-model/rock/tombstone.glb');
