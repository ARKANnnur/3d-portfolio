import * as THREE from 'three';

export const gradientShader = {
  uniforms: {
    time: { value: 0 },
    color1: { value: new THREE.Color('#ff69b4') }, // Pink
    color2: { value: new THREE.Color('#00ff7f') }, // Hijau neon
    color3: { value: new THREE.Color('#1e90ff') }, // Biru
  },
  vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
  fragmentShader: `
      uniform float time;
      uniform vec3 color1;
      uniform vec3 color2;
      uniform vec3 color3;
      varying vec2 vUv;
      void main() {
        // Gradasi berdasarkan posisi UV dan waktu
        float t = sin(time * 0.5) * 0.5 + 0.5;
        vec3 color = mix(color1, color2, vUv.y * t);
        color = mix(color, color3, vUv.x * (1.0 - t));
        gl_FragColor = vec4(color, 1.0);
      }
    `,
};
