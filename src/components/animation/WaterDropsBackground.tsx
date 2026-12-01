import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

// Blue, Light Blue, and Grey color palettes for 3D bubbles
const BUBBLE_COLORS = [
  new THREE.Color("#38bdf8"), // Light Blue
  new THREE.Color("#0284c7"), // Blue
  new THREE.Color("#94a3b8"), // Grey
];

function WaterBubbles({ count = 35 }: { count?: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Pre-generate bubble parameters with blue, light blue, and grey color assignments
  const bubbleData = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      const isRight = i % 2 === 0;
      const sideX = isRight
        ? 5 + pseudoRandom(i * 3 + 1) * 7
        : -12 + pseudoRandom(i * 3 + 1) * 7;

      data.push({
        x: sideX,
        isRight,
        y: (pseudoRandom(i * 4 + 2) - 0.5) * 18,
        z: (pseudoRandom(i * 4 + 3) - 0.5) * 4 - 0.5,
        scale: 0.02 + pseudoRandom(i * 4 + 4) * 0.05,
        // Significantly reduced speed (slow rising bubbles)
        speed: 0.1 + pseudoRandom(i + 200) * 0.15,
        wobbleSpeed: 0.4 + pseudoRandom(i + 300) * 0.6,
        wobbleAmp: 0.04 + pseudoRandom(i + 400) * 0.08,
        phase: pseudoRandom(i + 500) * Math.PI * 2,
        color: BUBBLE_COLORS[i % BUBBLE_COLORS.length],
      });
    }
    return data;
  }, [count]);

  useEffect(() => {
    if (!meshRef.current) return;
    bubbleData.forEach((b, i) => {
      meshRef.current?.setColorAt(i, b.color);
    });
    meshRef.current.instanceColor!.needsUpdate = true;
  }, [bubbleData]);

  useFrame((state, delta) => {
    if (!meshRef.current || document.hidden) return;
    const time = state.clock.getElapsedTime();

    bubbleData.forEach((b, i) => {
      // Move upward slowly
      b.y += b.speed * delta * 0.35;
      if (b.y > 9.5) {
        b.y = -9.5;
        const newSide = b.isRight
          ? 5 + pseudoRandom(i * 7 + time) * 7
          : -12 + pseudoRandom(i * 7 + time) * 7;
        b.x = newSide;
      }

      const currentX = b.x + Math.sin(time * b.wobbleSpeed + b.phase) * b.wobbleAmp;
      const currentZ = b.z + Math.cos(time * b.wobbleSpeed * 0.8 + b.phase) * (b.wobbleAmp * 0.6);

      dummy.position.set(currentX, b.y, currentZ);
      dummy.scale.setScalar(b.scale);
      dummy.updateMatrix();

      meshRef.current?.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshStandardMaterial
        roughness={0.1}
        metalness={0.1}
        transparent
        opacity={0.18}
      />
    </instancedMesh>
  );
}

function WaterParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 45;

  const [positions, speeds] = useMemo(() => {
    const posArray = new Float32Array(count * 3);
    const speedArray = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const isRight = i % 2 === 0;
      posArray[i * 3] = isRight ? 5 + pseudoRandom(i * 3 + 1) * 7 : -12 + pseudoRandom(i * 3 + 1) * 7;
      posArray[i * 3 + 1] = (pseudoRandom(i * 3 + 2) - 0.5) * 16;
      posArray[i * 3 + 2] = (pseudoRandom(i * 3 + 3) - 0.5) * 4 - 1;
      // Slower rising particles
      speedArray[i] = 0.08 + pseudoRandom(i + 100) * 0.12;
    }
    return [posArray, speedArray];
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current || document.hidden) return;
    const geo = pointsRef.current.geometry;
    const pos = geo.attributes.position;

    for (let i = 0; i < count; i++) {
      let y = pos.getY(i) + speeds[i] * delta * 0.4;
      if (y > 8.5) y = -8.5;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#7dd3fc"
        transparent
        opacity={0.15}
        sizeAttenuation
      />
    </points>
  );
}

function SideBubblesOverlay() {
  // Blue, light blue, and grey side bubbles with extended durations (slow rising: 24s to 45s)
  const leftBubbles = [
    { id: "l1", size: 14, left: "15%", duration: 28, delay: 0, color: "border-sky-400/40 bg-sky-400/10 shadow-[inset_0_0_8px_rgba(56,189,248,0.3)]" },
    { id: "l2", size: 22, left: "45%", duration: 38, delay: 4, color: "border-sky-300/40 bg-sky-300/10 shadow-[inset_0_0_8px_rgba(125,211,252,0.3)]" },
    { id: "l3", size: 10, left: "70%", duration: 24, delay: 8, color: "border-slate-300/40 bg-slate-400/10 shadow-[inset_0_0_8px_rgba(148,163,184,0.3)]" },
    { id: "l4", size: 18, left: "28%", duration: 34, delay: 2, color: "border-sky-500/40 bg-sky-500/10 shadow-[inset_0_0_8px_rgba(2,132,199,0.3)]" },
    { id: "l5", size: 26, left: "60%", duration: 44, delay: 7, color: "border-sky-300/40 bg-sky-200/10 shadow-[inset_0_0_8px_rgba(186,230,253,0.3)]" },
    { id: "l6", size: 12, left: "85%", duration: 30, delay: 11, color: "border-slate-400/40 bg-slate-300/10 shadow-[inset_0_0_8px_rgba(203,213,225,0.3)]" },
  ];

  const rightBubbles = [
    { id: "r1", size: 16, right: "20%", duration: 32, delay: 2, color: "border-sky-400/40 bg-sky-400/10 shadow-[inset_0_0_8px_rgba(56,189,248,0.3)]" },
    { id: "r2", size: 24, right: "50%", duration: 42, delay: 6, color: "border-slate-300/40 bg-slate-400/10 shadow-[inset_0_0_8px_rgba(148,163,184,0.3)]" },
    { id: "r3", size: 12, right: "75%", duration: 26, delay: 1, color: "border-sky-300/40 bg-sky-300/10 shadow-[inset_0_0_8px_rgba(125,211,252,0.3)]" },
    { id: "r4", size: 20, right: "35%", duration: 36, delay: 5, color: "border-sky-500/40 bg-sky-500/10 shadow-[inset_0_0_8px_rgba(2,132,199,0.3)]" },
    { id: "r5", size: 28, right: "65%", duration: 46, delay: 9, color: "border-slate-400/40 bg-slate-300/10 shadow-[inset_0_0_8px_rgba(203,213,225,0.3)]" },
    { id: "r6", size: 14, right: "85%", duration: 29, delay: 12, color: "border-sky-300/40 bg-sky-200/10 shadow-[inset_0_0_8px_rgba(186,230,253,0.3)]" },
  ];

  return (
    <>
      {/* Left side floating transparent water bubbles */}
      <div className="fixed top-0 bottom-0 left-0 w-12 sm:w-20 md:w-28 pointer-events-none z-20 overflow-hidden" aria-hidden="true">
        {leftBubbles.map((b) => (
          <div
            key={b.id}
            className={`absolute rounded-full border backdrop-blur-[0.5px] animate-side-bubble ${b.color}`}
            style={{
              width: `${b.size}px`,
              height: `${b.size}px`,
              left: b.left,
              bottom: "-40px",
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Right side floating transparent water bubbles */}
      <div className="fixed top-0 bottom-0 right-0 w-12 sm:w-20 md:w-28 pointer-events-none z-20 overflow-hidden" aria-hidden="true">
        {rightBubbles.map((b) => (
          <div
            key={b.id}
            className={`absolute rounded-full border backdrop-blur-[0.5px] animate-side-bubble ${b.color}`}
            style={{
              width: `${b.size}px`,
              height: `${b.size}px`,
              right: b.right,
              bottom: "-40px",
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}

export default function WaterDropsBackground() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleVisibility = () => {
      setIsVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  return (
    <>
      <SideBubblesOverlay />
      {isVisible && (
        <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden" aria-hidden="true">
          <Canvas
            camera={{ position: [0, 0, 6], fov: 55 }}
            gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
            dpr={[1, 1.5]}
          >
            <ambientLight intensity={1.0} />
            <directionalLight position={[5, 8, 5]} intensity={1.0} color="#e0f2fe" />

            {/* Note: WaterMesh background wave removed completely for performance & request requirements */}
            <WaterBubbles />
            <WaterParticles />
          </Canvas>
        </div>
      )}
    </>
  );
}
