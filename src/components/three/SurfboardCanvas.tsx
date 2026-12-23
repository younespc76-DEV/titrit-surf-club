"use client";

import { Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls, useGLTF } from "@react-three/drei";
import type * as THREE from "three";

interface SurfboardModelProps {
  scrollProgress: number;
  resetSignal: number;
}

function SurfboardModel({ scrollProgress, resetSignal }: SurfboardModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const gltf = useGLTF("/models/titrit-surfboard.glb");

  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.rotation.set(0.08, -0.35, -0.14);
    }
  }, [resetSignal]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    // Gentle ocean float + smooth scroll tilt + subtle cursor follow
    groupRef.current.position.y = Math.sin(t * 0.9) * 0.06;
    const targetRotY =
      -0.35 + t * 0.22 + scrollProgress * 1.15 + state.pointer.x * 0.28;
    const targetRotX = 0.08 + state.pointer.y * 0.14 + (scrollProgress - 0.5) * 0.18;
    const targetRotZ = -0.14 + Math.sin(t * 0.6) * 0.035;

    const damp = Math.min(1, delta * 3.5);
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
  resetSignal,
  onError,
}: {
  scrollProgress: number;
  resetSignal: number;
  onError?: () => void;
}) {
  return (
    <div className="h-full w-full">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.05, 4.15], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            onError?.();
          });
        }}
      >
        <ambientLight intensity={0.95} color="#FAF8F3" />
        <directionalLight position={[4, 5, 5]} intensity={1.75} color="#FFF4DF" />
        <directionalLight position={[-4, -2, -3]} intensity={0.85} color="#5BA8B8" />
        <pointLight position={[0, 2.5, 2.5]} intensity={0.6} color="#E9B65C" />

        <Suspense fallback={null}>
          <SurfboardModel scrollProgress={scrollProgress} resetSignal={resetSignal} />
          <ContactShadows
            position={[0, -1.48, 0]}
            opacity={0.42}
            scale={4.5}
            blur={2.4}
            far={2.6}
            color="#0A1317"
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
