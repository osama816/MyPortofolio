import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback || null;
    return this.props.children;
  }
}

function CyberCore({ isDark }) {
  const groupRef = useRef(null);
  const coreRef = useRef(null);
  const cageRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);
  const scrollProgress = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      scrollProgress.current = Math.min(window.scrollY / 900, 1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const targetX = state.pointer.x * 0.45;
    const targetY = state.pointer.y * 0.35;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetX + scrollProgress.current * 1.4,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -targetY + scrollProgress.current * 0.5,
        0.05
      );
      const targetScale = 1 - scrollProgress.current * 0.16;
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.06)
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.25;
      coreRef.current.rotation.z = Math.sin(t * 0.4) * 0.18;
    }

    if (cageRef.current) {
      cageRef.current.rotation.y -= delta * 0.16;
      cageRef.current.rotation.x += delta * 0.1;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.22;
      ring1Ref.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.5) * 0.12;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.18;
      ring2Ref.current.rotation.y = Math.PI / 3.2 + Math.cos(t * 0.4) * 0.12;
    }
  });

  const coreColor = isDark ? "#0ea5e9" : "#2563eb";
  const emissiveColor = isDark ? "#312e81" : "#1d4ed8";
  const wireColor = isDark ? "#7dd3fc" : "#38bdf8";
  const ringColor = isDark ? "#818cf8" : "#4f46e5";

  return (
    <group ref={groupRef}>
      <Float speed={1.8} rotationIntensity={0.45} floatIntensity={0.7}>
        {/* Organic liquid-crystal core */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.38, 6]} />
          <MeshDistortMaterial
            color={coreColor}
            emissive={emissiveColor}
            emissiveIntensity={isDark ? 0.55 : 0.25}
            roughness={0.18}
            metalness={0.82}
            distort={0.34}
            speed={2.2}
          />
        </mesh>

        {/* Outer geodesic wireframe lattice */}
        <mesh ref={cageRef} scale={1.76}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color={wireColor}
            emissive={wireColor}
            emissiveIntensity={0.35}
            wireframe
            transparent
            opacity={isDark ? 0.34 : 0.26}
          />
        </mesh>

        {/* Orbital Ring 1 */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.2, 0]}>
          <torusGeometry args={[2.22, 0.014, 16, 120]} />
          <meshStandardMaterial
            color={wireColor}
            emissive={wireColor}
            emissiveIntensity={0.7}
            transparent
            opacity={0.6}
          />
        </mesh>

        {/* Orbital Ring 2 */}
        <mesh ref={ring2Ref} rotation={[0.4, Math.PI / 3.2, 0]}>
          <torusGeometry args={[2.52, 0.011, 16, 120]} />
          <meshStandardMaterial
            color={ringColor}
            emissive={ringColor}
            emissiveIntensity={0.7}
            transparent
            opacity={0.45}
          />
        </mesh>
      </Float>

      {/* Ambient Floating Particles */}
      <Sparkles
        count={65}
        scale={6.4}
        size={isDark ? 2.4 : 2}
        speed={0.35}
        opacity={isDark ? 0.7 : 0.45}
        color={isDark ? "#7dd3fc" : "#4f46e5"}
      />
    </group>
  );
}

export function Hero3DScene({ isDark = true }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const fallbackGlow = useMemo(
    () => (
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-72 w-72 rounded-full bg-gradient-to-tr from-sky-500/30 via-indigo-500/20 to-purple-500/20 blur-3xl animate-pulse-glow" />
      </div>
    ),
    []
  );

  if (reducedMotion) return fallbackGlow;

  return (
    <WebGLErrorBoundary fallback={fallbackGlow}>
      <div className="h-full w-full" aria-hidden="true">
        <Suspense fallback={fallbackGlow}>
          <Canvas
            dpr={[1, 1.8]}
            camera={{ position: [0, 0, 6.2], fov: 42 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <ambientLight intensity={isDark ? 0.45 : 0.75} />
            <directionalLight position={[5, 5, 5]} intensity={1.8} color="#38bdf8" />
            <pointLight position={[-5, -3, 4]} intensity={2.2} color="#6366f1" />
            <pointLight position={[3, -4, -3]} intensity={1.4} color="#a855f7" />
            <CyberCore isDark={isDark} />
          </Canvas>
        </Suspense>
      </div>
    </WebGLErrorBoundary>
  );
}
