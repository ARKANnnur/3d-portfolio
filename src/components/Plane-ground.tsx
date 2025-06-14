import { Plane } from '@react-three/drei';
import { RigidBody } from '@react-three/rapier';

export default function PlaneGround() {
  return (
    <>
      <RigidBody type="fixed" colliders="cuboid" name='ground'>
        <Plane
          args={[100, 100]}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.1, 0]}
          receiveShadow
        >
          {/* <meshStandardMaterial map={groundTexture} /> */}
          <meshStandardMaterial color="#FFCA3A" flatShading={true} />
        </Plane>
      </RigidBody>
      <RigidBody type="fixed" colliders="cuboid">
        <mesh position={[0, 1, 50]} rotation={[0, 0, 0]}>
          <boxGeometry args={[100, 1, 0.1]} />
          <meshStandardMaterial transparent opacity={0} />
        </mesh>
      </RigidBody>
    </>
  );
}
