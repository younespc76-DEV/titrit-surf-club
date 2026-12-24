"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls, useGLTF } from "@react-three/drei";
import type * as THREE from "three";

interface SurfboardModelProps {
  scrollProgress: number;
  tiltDeg: number;
}

function SurfboardModel({ scrollProgress, tiltDeg }: SurfboardModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const gltf = useGLTF("/models/titrit-surfboard.glb");

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = Math.sin(t * 0.9) * 0.045;

    const tiltRad = (tiltDeg * Math.PI) / 180;
    const targetRotY = tiltRad * 2.1 + Math.sin(t * 0.45) * 0.16 + state.pointer.x * 0.22;
    const targetRotX = 0.04 + state.pointer.y * 0.1 + (scrollProgress - 0.5) * 0.14;
    const targetRotZ = -tiltRad * 0.55 + Math.sin(t * 0.5) * 0.02;

    const damp = Math.min(1, delta * 4);
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * damp;
    groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * damp;
    groupRef.current.rotation.z += (targetRotZ - groupRef.current.rotation.z) * damp;
  });

  return (
    <group ref={groupRef} scale={0.96}>
      <primitive object={gltf.scene} />
    </group>
  );
}

useGLTF.preload("/models/titrit-surfboard.glb");

export default function SurfboardCanvas({
  scrollProgress,
  tiltDeg,
  onError,
}: {
  scrollProgress: number;
  tiltDeg: number;
  onError?: () => void;
}) {
  return (
    <div className="h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.05, 4.1], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            onError?.();
          });
        }}
      >
        <ambientLight intensity={0.95} color="#D8E6EC" />
        <directionalLight position={[4, 5, 5]} intensity={1.8} color="#FFF4E0" />
        <directionalLight position={[-4, -1, 3]} intensity={0.95} color="#4EA6B8" />
        <pointLight position={[0, 2.2, 3.2]} intensity={0.65} color="#E9B65C" />

        <Suspense fallback={null}>
          <SurfboardModel scrollProgress={scrollProgress} tiltDeg={tiltDeg} />
          <ContactShadows
            position={[0, -1.36, 0]}
            opacity={0.52}
            scale={3.8}
            blur={2.8}
            far={2.6}
            color="#060B0E"
          />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.07}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={(3 * Math.PI) / 4}
        />
      </Canvas>
    </div>
  );
}
