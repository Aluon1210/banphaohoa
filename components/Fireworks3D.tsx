"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

type BurstProps = {
  origin: [number, number, number];
  apex: [number, number, number];
  delay: number;
  seed: number;
  primaryColor: string;
  secondaryColor: string;
  particleCount?: number;
};

function FireworkBurst({
  origin,
  apex,
  delay,
  seed,
  primaryColor,
  secondaryColor,
  particleCount = 320,
}: BurstProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const trailRef = useRef<THREE.Points>(null);
  const headRef = useRef<THREE.Points>(null);
  const elapsed = useRef(7.2 - delay);
  const count = particleCount;

  const { colors, velocities } = useMemo(() => {
    const colorValues = new Float32Array(count * 4 * 3);
    const particleVelocities: THREE.Vector3[] = [];

    const random = (index: number, salt: number) => {
      const value = Math.sin((seed + index * 19.17 + salt * 47.31) * 12.9898) * 43758.5453;
      return value - Math.floor(value);
    };

    const cPrimary = new THREE.Color(primaryColor);
    const cSecondary = new THREE.Color(secondaryColor);
    const cFlash = new THREE.Color("#FFFFFF");

    for (let i = 0; i < count; i += 1) {
      const angle = random(i, 1) * Math.PI * 2;
      const vertical = random(i, 2) * 2 - 1;
      const horizontal = Math.sqrt(Math.max(0, 1 - vertical * vertical));
      const speed = 1.1 + random(i, 3) * 1.35;
      particleVelocities.push(new THREE.Vector3(
        Math.cos(angle) * horizontal * speed,
        vertical * speed,
        Math.sin(angle) * horizontal * speed
      ));

      const roll = random(i, 4);
      const color = roll < 0.68
        ? cPrimary.clone().lerp(cFlash, random(i, 5) * 0.25)
        : roll < 0.9
          ? cSecondary.clone().lerp(cPrimary, random(i, 6) * 0.5)
          : cFlash.clone();

      for (let tail = 0; tail < 4; tail += 1) {
        const offset = (i * 4 + tail) * 3;
        const brightness = 1 - tail * 0.22;
        colorValues[offset] = color.r * brightness;
        colorValues[offset + 1] = color.g * brightness;
        colorValues[offset + 2] = color.b * brightness;
      }
    }

    return { colors: colorValues, velocities: particleVelocities };
  }, [count, primaryColor, secondaryColor, seed]);

  const burstPositions = useMemo(() => new Float32Array(count * 4 * 3), [count]);
  const trailPositions = useMemo(() => new Float32Array(48 * 3), []);
  const headPositions = useMemo(() => new Float32Array(3), []);

  useFrame((_, delta) => {
    const burst = pointsRef.current;
    const trail = trailRef.current;
    const head = headRef.current;
    if (!burst || !trail || !head) return;

    elapsed.current += Math.min(delta, 0.05);
    if (elapsed.current > 7.2) elapsed.current = 0;

    const t = elapsed.current;
    const burstAttribute = burst.geometry.getAttribute("position");
    const trailAttribute = trail.geometry.getAttribute("position");
    const headAttribute = head.geometry.getAttribute("position");
    const burstMaterial = burst.material as THREE.PointsMaterial;
    const trailMaterial = trail.material as THREE.PointsMaterial;
    const headMaterial = head.material as THREE.PointsMaterial;

    if (t < 0) {
      burstMaterial.opacity = 0;
      trailMaterial.opacity = 0;
      headMaterial.opacity = 0;
      return;
    }

    const launchDuration = 1.25;
    if (t < launchDuration) {
      const launchProgress = t / launchDuration;
      const ease = 1 - Math.pow(1 - launchProgress, 1.7);
      const headX = THREE.MathUtils.lerp(origin[0], apex[0], ease);
      const headY = THREE.MathUtils.lerp(origin[1], apex[1], ease);
      const headZ = THREE.MathUtils.lerp(origin[2], apex[2], ease);

      headAttribute.setXYZ(0, headX, headY, headZ);
      headAttribute.needsUpdate = true;
      headMaterial.opacity = 0.95;

      for (let i = 0; i < 48; i += 1) {
        const trailProgress = THREE.MathUtils.clamp(
          ease - i * 0.022,
          0,
          ease
        );
        const distanceProgress = ease > 0
          ? THREE.MathUtils.clamp(trailProgress / ease, 0, 1)
          : 0;
        trailAttribute.setXYZ(
          i,
          THREE.MathUtils.lerp(origin[0], headX, distanceProgress),
          THREE.MathUtils.lerp(origin[1], headY, distanceProgress),
          THREE.MathUtils.lerp(origin[2], headZ, distanceProgress)
        );
      }
      trailAttribute.needsUpdate = true;
      trailMaterial.opacity = Math.min(0.95, launchProgress * 3);
      burstMaterial.opacity = 0;
      return;
    }

    trailMaterial.opacity = 0;
    headMaterial.opacity = 0;
    const burstTime = t - launchDuration;
    const gravity = 0.42;
    const drag = 0.24;

    for (let i = 0; i < count; i += 1) {
      const velocity = velocities[i];
      for (let tail = 0; tail < 4; tail += 1) {
        const age = Math.max(0, burstTime - tail * 0.045);
        const effectiveTime = (1 - Math.exp(-drag * age)) / drag;
        const x = apex[0] + velocity.x * effectiveTime;
        const y = apex[1] + velocity.y * effectiveTime - 0.5 * gravity * age * age;
        const z = apex[2] + velocity.z * effectiveTime;
        burstAttribute.setXYZ(i * 4 + tail, x, y, z);
      }
    }

    burstAttribute.needsUpdate = true;
    const fadeIn = Math.min(1, burstTime / 0.12);
    const fadeOut = Math.max(0, (4.15 - burstTime) / 1.35);
    burstMaterial.opacity = Math.min(1, fadeIn * fadeOut);
  });

  return (
    <>
      <points ref={headRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[headPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#FFFFFF"
          size={0.16}
          sizeAttenuation
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <points ref={trailRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[trailPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={primaryColor}
          size={0.045}
          sizeAttenuation
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <points ref={pointsRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[burstPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.065}
          sizeAttenuation
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          vertexColors
        />
      </points>
    </>
  );
}

function FireworkField() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <FireworkBurst
        origin={[-8, -4, -2]}
        apex={[-7, 1.2, -2]}
        delay={1}
        seed={444}
        primaryColor="#FF6B38"
        secondaryColor="#60B7FF"
        particleCount={260}
      />
      <FireworkBurst
        origin={[8, -4, -2]}
        apex={[7, 0.8, -2]}
        delay={2.8}
        seed={555}
        primaryColor="#64FFBA"
        secondaryColor="#32CBFF"
        particleCount={280}
      />
      <FireworkBurst
        origin={[-6, -4, -1]}
        apex={[-5.4, -0.2, -1]}
        delay={4.8}
        seed={666}
        primaryColor="#F96EFF"
        secondaryColor="#9778FF"
        particleCount={300}
      />
      <FireworkBurst
        origin={[6, -4, -1]}
        apex={[5.6, 1.4, -1]}
        delay={5.1}
        seed={777}
        primaryColor="#60B7FF"
        secondaryColor="#FF4666"
        particleCount={420}
      />
      <FireworkBurst
        origin={[0, -4, -1]}
        apex={[0, 0.7, -1]}
        delay={5.4}
        seed={888}
        primaryColor="#8FC5FF"
        secondaryColor="#FF72BA"
        particleCount={480}
      />
      <FireworkBurst
        origin={[-5.2, -3.3, -2.1]}
        apex={[-3.2, 1.8, -1.8]}
        delay={0.2}
        seed={111}
        primaryColor="#5A8DFF"
        secondaryColor="#FF4F86"
        particleCount={300}
      />
      <FireworkBurst
        origin={[4.8, -3.4, -2.4]}
        apex={[3.2, 2.1, -1.5]}
        delay={2.15}
        seed={222}
        primaryColor="#FF61D8"
        secondaryColor="#A886FF"
        particleCount={350}
      />
      <FireworkBurst
        origin={[0.2, -3.6, -2.8]}
        apex={[0.2, 2.8, -2.2]}
        delay={4.1}
        seed={333}
        primaryColor="#49EAFF"
        secondaryColor="#65FFAC"
        particleCount={380}
      />
      <Sparkles
        color="#83B3FF"
        count={130}
        noise={0.25}
        opacity={0.42}
        scale={[12, 7, 3]}
        size={1.8}
        speed={0.12}
      />
    </>
  );
}

export default function Fireworks3D() {
  return (
    <Canvas
      aria-hidden="true"
      camera={{ fov: 46, position: [0, 0, 8] }}
      className="fireworks-canvas"
      dpr={[1, 1.35]}
      fallback={<span aria-hidden="true" />}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
    >
      <FireworkField />
    </Canvas>
  );
}
