import { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

class ShaderBoundary extends Component {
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

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform float uScroll;
  uniform float uIsDark;

  // Classic 2D hash & smooth value noise
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
    vec2 m = (uMouse - 0.5) * 1.4;

    float t = uTime * 0.16;
    float dist = length(uv - m * 0.65);
    float ripple = sin(dist * 10.0 - uTime * 1.1) * exp(-dist * 3.2) * 0.14;

    // Domain warping for molten silk / topographic obsidian waves
    vec2 q = vec2(
      fbm(uv * 1.65 + vec2(0.0, t + uScroll * 0.8) + m * 0.25),
      fbm(uv * 1.65 + vec2(5.2, 1.3 - t * 0.8))
    );

    vec2 r = vec2(
      fbm(uv * 2.1 + 2.8 * q + vec2(1.7, 9.2) + t * 0.5 + ripple),
      fbm(uv * 2.1 + 2.8 * q + vec2(8.3, 2.8) - t * 0.4)
    );

    float f = fbm(uv * 1.5 + 2.6 * r + ripple);

    // Subtle crisp topographic contour lines
    float contour = abs(fract(f * 11.0) - 0.5);
    float line = smoothstep(0.055, 0.008, contour);

    // Specular ridge near pointer & center-top
    float emberSpot = smoothstep(0.68, 0.15, dist) * smoothstep(0.5, 0.92, f);

    if (uIsDark > 0.5) {
      vec3 base = vec3(0.039, 0.039, 0.035);          // #0A0A09 matte carbon
      vec3 silk = vec3(0.115, 0.112, 0.104);          // warm obsidian fold
      vec3 bone = vec3(0.957, 0.941, 0.910);          // #F4F0E8 gallery bone
      vec3 ember = vec3(1.0, 0.302, 0.0);             // #FF4D00 vermilion

      vec3 col = mix(base, silk, smoothstep(0.25, 0.88, f));
      col += bone * line * 0.055;
      col += ember * (emberSpot * 0.42 + line * smoothstep(0.55, 0.0, dist) * 0.25);

      // Gentle vignette so center silhouette & typography pop crisply
      float vig = smoothstep(1.35, 0.22, length(uv * vec2(0.82, 1.0)));
      col *= mix(0.68, 1.08, vig);
      gl_FragColor = vec4(col, 1.0);
    } else {
      vec3 base = vec3(0.957, 0.941, 0.910);          // #F4F0E8 gallery bone
      vec3 silk = vec3(0.885, 0.862, 0.820);          // warm archival paper shadow
      vec3 ink = vec3(0.04, 0.04, 0.035);
      vec3 ember = vec3(1.0, 0.302, 0.0);

      vec3 col = mix(base, silk, smoothstep(0.3, 0.85, f));
      col = mix(col, ink, line * 0.05);
      col = mix(col, ember, emberSpot * 0.16);
      gl_FragColor = vec4(col, 1.0);
    }
  }
`;

function FluidPlane({ isDark }) {
  const matRef = useRef(null);
  const smoothMouse = useRef(new THREE.Vector2(0.5, 0.5));
  const targetMouse = useRef(new THREE.Vector2(0.5, 0.5));
  const scrollVal = useRef(0);
  const { size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uScroll: { value: 0 },
      uIsDark: { value: isDark ? 1.0 : 0.0 },
    }),
    []
  );

  useEffect(() => {
    const onMove = (e) => {
      targetMouse.current.set(
        e.clientX / Math.max(window.innerWidth, 1),
        1.0 - e.clientY / Math.max(window.innerHeight, 1)
      );
    };
    const onScroll = () => {
      scrollVal.current = Math.min(window.scrollY / 1400, 1.5);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useFrame((state) => {
    if (!matRef.current) return;
    smoothMouse.current.lerp(targetMouse.current, 0.05);
    matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    matRef.current.uniforms.uMouse.value.copy(smoothMouse.current);
    matRef.current.uniforms.uResolution.value.set(
      state.gl.domElement.width,
      state.gl.domElement.height
    );
    matRef.current.uniforms.uScroll.value = THREE.MathUtils.lerp(
      matRef.current.uniforms.uScroll.value,
      scrollVal.current,
      0.06
    );
    matRef.current.uniforms.uIsDark.value = THREE.MathUtils.lerp(
      matRef.current.uniforms.uIsDark.value,
      isDark ? 1.0 : 0.0,
      0.08
    );
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

export function LiquidShaderBg({ isDark = true }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  if (reduced) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#F4F0E8] dark:bg-[#0A0A09]"
      />
    );
  }

  return (
    <ShaderBoundary
      fallback={
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#F4F0E8] dark:bg-[#0A0A09]"
        />
      }
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Canvas
          dpr={[1, 1.5]}
          gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
          camera={{ position: [0, 0, 1] }}
        >
          <FluidPlane isDark={isDark} />
        </Canvas>
      </div>
    </ShaderBoundary>
  );
}
