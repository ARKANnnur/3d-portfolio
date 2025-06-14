import { Text3D } from '@react-three/drei';
import { RapierRigidBody, RigidBody } from '@react-three/rapier';
import { useEffect, useMemo, useRef } from 'react';
import { Euler, Vector3Tuple } from 'three';

interface CustomTextProps {
  text?: string;
  position?: Vector3Tuple;
  rotation?: Vector3Tuple;
  gravity?: number;
  spacing?: number;
  lineHeight?: number;
  align?: 'left' | 'center' | 'right';
}

export default function CustomText({
  text = 'HELLO\nWORLD',
  position = [0, 0, 40],
  rotation = [0, 0, 0],
  gravity = 2,
  spacing = 2,
  lineHeight = 1.2,
  align = 'center', // default center
}: CustomTextProps) {
  const rigidRefs = useRef<RapierRigidBody[]>([]);
  const landedFlags = useRef<boolean[]>([]);

  useEffect(() => {
    rigidRefs.current.forEach((ref) => {
      if (ref) {
        ref.setGravityScale(gravity ?? 0, true);
        if (gravity > 0) {
          // Paksa gerak agar physics engine tahu harus update
          ref.applyImpulse({ x: 0, y: 1, z: 0 }, true);
        }
      }
    });
  }, [gravity]);

  const letters = useMemo(() => {
    const lines = text.split('\n');
    const result: { char: string; position: Vector3Tuple }[] = [];

    lines.forEach((line, lineIndex) => {
      const lineLength = line.length;
      const lineWidth = lineLength * spacing;
      [...line].forEach((char, charIndex) => {
        let xOffset = charIndex * spacing;
        if (align === 'center') {
          xOffset -= lineWidth / 2;
        } else if (align === 'right') {
          xOffset -= lineWidth;
        }

        const yOffset = -lineIndex * lineHeight;

        result.push({
          char,
          position: [xOffset, yOffset, 0],
        });
      });
    });

    return result;
  }, [text, spacing, align, lineHeight]);

  const eulerRotation = new Euler(
    (rotation[0] * Math.PI) / 180,
    (rotation[1] * Math.PI) / 180,
    (rotation[2] * Math.PI) / 180
  );

  return (
    <group position={position} rotation={eulerRotation}>
      {letters.map(({ char, position: letterPosition }, i) => (
        <RigidBody
          key={i}
          ref={(ref) => {
            if (ref) {
              rigidRefs.current[i] = ref;
            }
          }}
          type="dynamic"
          gravityScale={gravity}
          position={letterPosition}
          restitution={0.5}
          friction={0.5}
          linearDamping={0.2}
          angularDamping={0.2}
          colliders="cuboid"
          mass={0.2}
          enabledRotations={[false, true, false]}
          onCollisionEnter={(e) => {
            const other = e.other.rigidBodyObject;

            if (other?.name === 'ground') {
              // Cek apakah ini tumbukan pertama
              if (!landedFlags.current[i]) {
                landedFlags.current[i] = true; // Tandai sudah mendarat

                const ref = rigidRefs.current[i];
                if (ref) {
                  // --- PERBAIKAN UTAMA DI SINI ---
                  // Beri jeda 100ms sebelum mengaktifkan semua rotasi.
                  // Ini memberi waktu bagi huruf untuk stabil setelah tumbukan awal.
                  setTimeout(() => {
                    ref.setEnabledRotations(true, true, true, true);
                    ref.setGravityScale(0.5, true);
                  }, 300); // Anda bisa menyesuaikan durasi jeda ini
                }
              }
            }
          }}
        >
          <Text3D
            font="/font/Sub.json"
            size={2}
            height={0.4}
            curveSegments={12}
            bevelEnabled={false}
          >
            {char}
            <meshNormalMaterial />
          </Text3D>
        </RigidBody>
      ))}
    </group>
  );
}
