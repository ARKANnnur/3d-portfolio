import { Plane } from '@react-three/drei';
import { CuboidCollider, RigidBody } from '@react-three/rapier';

export default function PlaneGround() {
  return (
    <>
      <RigidBody type="fixed" colliders="cuboid" name="ground">
        <Plane
          args={[100, 110]}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.1, 0]}
          receiveShadow
        >
          {/* <meshStandardMaterial map={groundTexture} /> */}
          <meshStandardMaterial color="#FFCA3A" flatShading={true} />
        </Plane>
      </RigidBody>

      <RigidBody type="fixed" position={[0, 0, 55]}>
        <CuboidCollider args={[50, 0.1, 0.05]} />
      </RigidBody>

      <RigidBody type="fixed" position={[0, 0, -55]}>
        <CuboidCollider args={[50, 0.1, 0.05]} />
      </RigidBody>

      <RigidBody type="fixed" position={[50, 0, 0]}>
        <CuboidCollider args={[0.05, 0.1, 55]} />
      </RigidBody>

      <RigidBody type="fixed" position={[-50, 0, 0]}>
        <CuboidCollider args={[0.05, 0.1, 55]} />
      </RigidBody>
    </>
  );
}
