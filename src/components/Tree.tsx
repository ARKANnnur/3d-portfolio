// Import library dan hook yang diperlukan
import { useGLTF } from '@react-three/drei'; // Untuk memuat model GLTF/GLB
import { useRef, useEffect, memo } from 'react'; // Hook React standar
import * as THREE from 'three'; // Seluruh library Three.js, untuk akses ke kelas seperti THREE.Mesh, dll.
import { useThree } from '@react-three/fiber'; // Hook R3F untuk mengakses state Three.js (seperti renderer)

// Komponen Model dibungkus dengan React.memo untuk mencegah re-render yang tidak perlu
// jika props-nya tidak berubah. Namun, komponen ini tidak menerima props,
// jadi memo di sini mungkin tidak banyak berpengaruh kecuali parent-nya yang sering re-render.
const Model = memo(function Model() {
  // 1. Memuat model GLB
  // Menggunakan useGLTF untuk memuat file "/3d-model/car.glb".
  // Hasilnya adalah objek yang berisi 'scene' (model 3D itu sendiri), 'animations', dll.
  const tree = useGLTF('/3d-model/car.glb');

  // 2. Membuat Ref untuk mesh
  // useRef untuk mendapatkan referensi langsung ke objek Three.js di scene (dalam hal ini <primitive>).
  // Tipe THREE.Group karena scene GLTF biasanya adalah sebuah Group.
  const meshRef = useRef<THREE.Group>(null);

  // 3. Mengakses state Three.js dari R3F
  // useThree() memberikan akses ke objek-objek inti R3F, seperti 'gl' (renderer WebGL).
  const { gl } = useThree();

  // 4. useEffect untuk operasi setelah model dimuat dan setup lainnya
  // Efek ini akan berjalan setelah render pertama dan setiap kali 'tree' atau 'gl' berubah.
  // 'tree' akan berubah saat model selesai dimuat. 'gl' biasanya konstan.
  useEffect(() => {
    // Pastikan scene model sudah ada (model telah selesai dimuat)
    if (tree.scene) {
      // OPTIMASI GEOMETRI & MATERIAL PADA SETIAP MESH ANAK
      tree.scene.traverse((child) => {
        // Iterasi melalui semua objek anak di dalam scene model
        if (child instanceof THREE.Mesh) {
          // Jika anak adalah sebuah Mesh
          // Optimasi Geometri:
          // Menghitung bounding sphere dan bounding box.
          // Ini tidak secara langsung "mengoptimalkan" data geometri (mengurangi poligon),
          // tetapi penting untuk frustum culling yang efisien (tidak merender objek di luar pandangan kamera).
          child.geometry.computeBoundingSphere();
          child.geometry.computeBoundingBox();

          // Optimasi Material:
          if (child.material) {
            // Jika mesh memiliki material
            // Render hanya sisi depan poligon.
            // Ini adalah optimasi yang baik jika model Anda solid dan bagian belakangnya tidak akan pernah terlihat.
            // Mengurangi jumlah fragmen yang perlu diproses GPU. Defaultnya seringkali sudah FrontSide.
            child.material.side = THREE.FrontSide;

            // Mengaktifkan frustum culling untuk mesh ini.
            // Objek tidak akan dirender jika berada di luar frustum (bidang pandang) kamera.
            // Ini biasanya true secara default untuk THREE.Mesh, jadi ini lebih bersifat penegasan.
            child.frustumCulled = true;
          }
        }
      });

      // PENCATATAN STATISTIK MODEL (untuk debugging dan informasi)
      let totalVertices = 0;
      let totalTriangles = 0;

      tree.scene.traverse((child) => {
        // Iterasi lagi untuk menghitung statistik
        if (child instanceof THREE.Mesh) {
          const geometry = child.geometry;
          if (geometry) {
            // Jumlah vertices didapat dari atribut 'position'
            totalVertices += geometry.attributes.position.count;
            // Jumlah triangles: jika indexed, dibagi 3. Jika non-indexed, jumlah vertices dibagi 3.
            totalTriangles +=
              geometry.index !== null
                ? geometry.index.count / 3
                : geometry.attributes.position.count / 3;
          }
        }
      });

      // Menampilkan statistik di console
      console.log(`Model Statistics:
        Total Vertices: ${totalVertices}
        Total Triangles: ${totalTriangles}
        Performance Impact: ${
          // Penilaian dampak performa sederhana berdasarkan jumlah triangle
          totalTriangles > 50000
            ? 'High'
            : totalTriangles > 20000
            ? 'Medium'
            : 'Low'
        }
      `);
    }

    // OPTIMASI RENDERER
    // Memberi petunjuk ke browser untuk menggunakan GPU performa tinggi jika tersedia (misalnya pada laptop dengan GPU terintegrasi dan diskrit).
    // Ini sebaiknya diatur saat inisialisasi renderer. Di R3F, cara yang lebih idiomatik adalah melalui prop 'gl' pada komponen <Canvas />.
    gl.powerPreference = 'high-performance';

    // FUNGSI CLEANUP (dijalankan saat komponen unmount atau sebelum efek ini dijalankan lagi)
    return () => {
      // Traverse lagi untuk membersihkan memori GPU yang digunakan oleh model
      tree.scene.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          // Membersihkan geometri dari memori GPU
          child.geometry.dispose();
          // Membersihkan material(s) dari memori GPU
          if (Array.isArray(child.material)) {
            // Jika ada array material (multi-material object)
            child.material.forEach((material) => material.dispose());
          } else if (child.material) {
            // Jika satu material
            child.material.dispose();
          }
        }
      });
      // Catatan: Tekstur yang terkait dengan material juga perlu di-dispose jika tidak di-manage otomatis.
      // useGLTF dan Drei biasanya menangani ini dengan baik, tetapi untuk material kustom, ini penting.
    };
  }, [tree, gl]); // Dependensi useEffect

  // 5. Merender model
  // Menggunakan <primitive /> untuk merender objek Three.js yang sudah ada (tree.scene).
  // Ini adalah cara standar untuk mengintegrasikan objek Three.js murni ke dalam scene R3F.
  return (
    <primitive
      ref={meshRef} // Mengaitkan ref
      object={tree.scene} // Objek Three.js yang akan dirender
      scale={1} // Skala model
      position={[0, 0, 0]} // Posisi model
    />
  );
});

// PRELOADING MODEL (di luar komponen)
// Memuat model "/3d-model/car2.glb" di latar belakang.
// Argumen kedua 'true' biasanya berkaitan dengan path ke decoder Draco atau flag untuk menggunakan Draco.
// Komentar "Enable draco compression" berarti model 'car2.glb' *harus sudah* dikompresi dengan Draco.
// Preload ini untuk 'car2.glb', sedangkan komponen 'Model' memuat 'car.glb'. Ini perlu diperhatikan.
useGLTF.preload('/3d-model/car2.glb', true);

// Mengekspor komponen Model sebagai Tree
export { Model as Tree };
