"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, ContactShadows } from "@react-three/drei";
import { useRef, Suspense, useMemo } from "react";
import * as THREE from "three";

// A stylized plate with food — made from primitive geometries
function Plate({
  position,
  plateColor,
  foodColor,
  garnishColor,
  rotSpeed = 0.3,
  scale = 1,
}: {
  position: [number, number, number];
  plateColor: string;
  foodColor: string;
  garnishColor: string;
  rotSpeed?: number;
  scale?: number;
}) {
  const group = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * rotSpeed;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.6}>
      <group ref={group} position={position} scale={scale}>
        {/* Plate base — wide thin cylinder */}
        <mesh castShadow receiveShadow position={[0, 0, 0]}>
          <cylinderGeometry args={[1.4, 1.45, 0.08, 64]} />
          <meshStandardMaterial color={plateColor} roughness={0.25} metalness={0.1} />
        </mesh>
        {/* Plate rim */}
        <mesh position={[0, 0.04, 0]}>
          <torusGeometry args={[1.3, 0.04, 16, 64]} />
          <meshStandardMaterial color={plateColor} roughness={0.2} metalness={0.15} />
        </mesh>
        {/* Inner plate well */}
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[1.05, 1.05, 0.04, 64]} />
          <meshStandardMaterial color={plateColor} roughness={0.35} />
        </mesh>

        {/* Main food item — sphere-ish protein */}
        <mesh castShadow position={[0.1, 0.22, 0.05]}>
          <sphereGeometry args={[0.35, 32, 32]} />
          <meshStandardMaterial color={foodColor} roughness={0.6} />
        </mesh>
        {/* Secondary food mound */}
        <mesh castShadow position={[-0.3, 0.18, -0.2]}>
          <sphereGeometry args={[0.25, 32, 32]} />
          <meshStandardMaterial color={foodColor} roughness={0.7} />
        </mesh>
        {/* Garnish leaves */}
        <mesh castShadow position={[0.35, 0.3, -0.2]} rotation={[0.4, 0.2, 0.3]}>
          <coneGeometry args={[0.12, 0.3, 8]} />
          <meshStandardMaterial color={garnishColor} roughness={0.5} />
        </mesh>
        <mesh castShadow position={[-0.1, 0.35, 0.35]} rotation={[-0.2, 0.6, 0]}>
          <coneGeometry args={[0.09, 0.22, 8]} />
          <meshStandardMaterial color={garnishColor} roughness={0.5} />
        </mesh>
        {/* Sauce drizzle — small flattened spheres */}
        <mesh position={[0.4, 0.09, 0.3]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#7a1e0a" roughness={0.4} />
        </mesh>
        <mesh position={[-0.45, 0.09, 0.15]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#7a1e0a" roughness={0.4} />
        </mesh>
      </group>
    </Float>
  );
}

// Floating spice particles
function Spices({ count = 60 }: { count?: number }) {
  const points = useRef<THREE.Points>(null!);

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#E85D04"), // orange
      new THREE.Color("#F48C06"), // amber
      new THREE.Color("#9D0208"), // deep red
      new THREE.Color("#DC2F02"), // red
      new THREE.Color("#606C38"), // olive
      new THREE.Color("#FFBA08"), // gold
    ];
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, [count]);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.03;
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particles.positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[particles.colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.07} vertexColors transparent opacity={0.85} sizeAttenuation />
    </points>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 6, 4]} intensity={1.3} color="#fff4e0" castShadow />
      <directionalLight position={[-5, 3, -3]} intensity={0.4} color="#ff9a5a" />
      <pointLight position={[0, -2, 3]} intensity={0.6} color="#ffb347" />

      {/* Three plates in a gentle arc */}
      <Plate
        position={[-2.6, -0.2, 0]}
        plateColor="#f8f2e7"
        foodColor="#b85c2e"
        garnishColor="#4a6b2a"
        rotSpeed={0.35}
        scale={0.9}
      />
      <Plate
        position={[0, 0.3, 0.8]}
        plateColor="#1a1410"
        foodColor="#d94f1e"
        garnishColor="#6b8e3a"
        rotSpeed={-0.25}
        scale={1.15}
      />
      <Plate
        position={[2.6, -0.2, 0]}
        plateColor="#f1e3c6"
        foodColor="#a43725"
        garnishColor="#527a2d"
        rotSpeed={0.4}
        scale={0.9}
      />

      <Spices count={80} />

      <ContactShadows
        position={[0, -1.6, 0]}
        opacity={0.45}
        scale={14}
        blur={2.4}
        far={4}
      />
      <Environment preset="apartment" />
    </>
  );
}

export function Hero3D() {
  return (
    <div className="absolute inset-0 -z-0">
      <Canvas
        camera={{ position: [0, 2.2, 7], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
