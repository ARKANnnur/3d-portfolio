import { Text3D } from '@react-three/drei';
import { RigidBody } from '@react-three/rapier';
import { useMemo } from 'react';

const text = `HELLO\nWORLD`;

export default function Hello() {
  const letters = useMemo(() => {
    const lines = text.split('\n');
    const spacing = 2; // atur jarak antar huruf
    const lineHeight = 1.2;

    const result = [];
    lines.forEach((line, lineIndex) => {
      [...line].forEach((char, charIndex) => {
        result.push({
          char,
          position: [
            charIndex * spacing - (line.length * spacing) / 2,
            !lineIndex ? 1 * lineHeight : 0,
            40,
          ],
        });
      });
    });
    console.log(result);
    return result;
  }, []);

  return (
    <>
      {letters.map(({ char, position }, i) => (
        <RigidBody
          key={i}
          type="dynamic"
          position={position}
          restitution={0.5}
          friction={0.5}
          linearDamping={0.2}
          angularDamping={0.2}
          colliders="cuboid"
          mass={1}
        >
          <Text3D
            font="/font/Sub.json"
            size={1.4}
            height={0.4}
            curveSegments={12}
            bevelEnabled={false}
          >
            {char}
            <meshNormalMaterial />
          </Text3D>
        </RigidBody>
      ))}
      {/* <Text3D
        curveSegments={32}
        bevelEnabled
        bevelSize={0.04}
        bevelThickness={0.1}
        height={0.5}
        lineHeight={0.35}
        letterSpacing={0}
        size={1.5}
        font="/font/Sub.json"
      >
        {`hello\nworld`}
        <meshNormalMaterial />
      </Text3D> */}
    </>
  );
}
