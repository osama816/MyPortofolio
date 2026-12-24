import { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

class SculptureBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function ObsidianMonolith({ isDark }) {
  const knotRef = useRef(null);
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    if (knotRef.current) {
      knotRef.current.rotation.y += delta * 0.22;
      knotRef.current.rotation.x += delta * 0.08;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.55,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.35,
        0.04
      );
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.45}>
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[1.15, 0.32, 160, 28, 2, 3]} />
          <MeshDistortMaterial
            color={isDark ? "#1a1917" : "#24221f"}
            emissive="#FF4D00"
            emissiveIntensity={isDark ? 0.14 : 0.08}
            metalness={0.94}
            roughness={0.18}
            distort={0.12}
            speed={1.4}
          />
        </mesh>
      </Float>
    </group>
  );
}

export function SculptureScene({ isDark = true }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (reduced) return null;

  return (
    <SculptureBoundary>
      <div className="h-full w-full" aria-hidden="true">
        <Suspense fallback={null}>
          <Canvas
            dpr={[1, 1.8]}
            camera={{ position: [0, 0, 5.2], fov: 38 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <ambientLight intensity={isDark ? 0.35 : 0.65} />
            <directionalLight position={[4, 6, 4]} intensity={2.4} color="#F4F0E8" />
            <pointLight position={[-4, -2, 3]} intensity={3.2} color="#FF4D00" />
            <pointLight position={[3, -4, -2]} intensity={1.2} color="#F4F0E8" />
            <ObsidianMonolith isDark={isDark} />
          </Canvas>
        </Suspense>
      </div>
    </SculptureBoundary>
  );
}
