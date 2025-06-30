import * as THREE from 'three';
import { useMemo } from 'react';
import { useLoader } from '@react-three/fiber';

export default function Projects() {
  return (
    <>
      <Billboard position={[-45, 0, 10]} />
      <Billboard position={[-45, 0, 0]} />
      <Billboard position={[-45, 0, -10]} />
      <Billboard position={[-30, 0, 0]} />
      <Billboard position={[-30, 0, -10]} />
    </>
  );
}

function Billboard({ position = [-30, 0, 10] }) {
  // Load image sebagai tekstur
  const texture = useLoader(THREE.TextureLoader, '/projects/pizza.png');
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 1);

  // Geometri & Material
  const { boardGeo, poleGeo } = useMemo(() => {
    const boardGeo = new THREE.BoxGeometry(0.4, 4, 8); // vertical board
    const poleGeo = new THREE.BoxGeometry(0.2, 1.5, 0.4);
    return { boardGeo, poleGeo };
  }, []);

  // Material dengan texture
  const boardMat = useMemo(() => {
    const mat = new THREE.MeshBasicMaterial({ map: texture });
    return mat;
  }, [texture]);

  const poleMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#888' }),
    []
  );

  return (
    <group position={position}>
      {/* Papan utama dengan gambar */}
      <mesh geometry={boardGeo} material={boardMat} position={[0, 3, 0]} />

      {/* Tiang kiri */}
      <mesh geometry={poleGeo} material={poleMat} position={[0, 0.5, -2.5]} />

      {/* Tiang kanan */}
      <mesh geometry={poleGeo} material={poleMat} position={[0, 0.5, 2.5]} />
    </group>
  );
}
