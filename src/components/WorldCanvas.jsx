import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { useApp } from '../context/AppContext';

function ParticleNebula() {
  const count = 900;
  const ref = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 25;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      const hue = 0.48 + Math.random() * 0.25;
      const c = new THREE.Color().setHSL(hue, 1, 0.55 + Math.random() * 0.2);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.003;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.02) * 0.01;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} vertexColors transparent opacity={0.45} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function SceneContent() {
  const { mouseRef } = useApp();
  const { camera } = useThree();
  const target = useRef({ x: 0, y: 0, z: 10 });

  useFrame(() => {
    const mouse = mouseRef.current;
    target.current.x = mouse.x * 1.5;
    target.current.y = mouse.y * 1.0 + 0.5;
    target.current.z = 10;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, target.current.x, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, target.current.y, 0.035);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, target.current.z, 0.035);
    camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <fog attach="fog" args={['#03091e', 12, 35]} />
      <ambientLight intensity={0.15} />
      <pointLight position={[10, 10, 10]} intensity={2} color="#00d2ff" />
      <pointLight position={[-10, -5, 5]} intensity={1.5} color="#0055ff" />
      <pointLight position={[0, -10, 10]} intensity={1} color="#1e40af" />

      <ParticleNebula />
      <Stars radius={100} depth={80} count={1500} factor={4} saturation={0.8} fade speed={0.25} />

      <EffectComposer>
        <Bloom intensity={0.3} luminanceThreshold={0.15} luminanceSmoothing={0.85} mipmapBlur />
        <Vignette offset={0.2} darkness={0.6} />
      </EffectComposer>
    </>
  );
}

export default function WorldCanvas() {
  return (
    <div className="world-canvas" id="world-canvas">
      <Canvas
        camera={{ position: [0, 1, 10], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <SceneContent />
      </Canvas>
    </div>
  );
}
