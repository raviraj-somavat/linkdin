import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  OrbitControls,
  Float,
  RoundedBox,
  Torus,
  Sparkles,
  MeshDistortMaterial,
} from '@react-three/drei';

function InteractiveLoader3D({ progress, pulse, onPulse }) {
  const cubeRef = useRef();
  const outerRingRef = useRef();
  const innerRingRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const speedMultiplier = 1 + (progress / 100) * 1.5 + pulse * 4;

    if (cubeRef.current) {
      cubeRef.current.rotation.y += delta * 1.2 * speedMultiplier;
      cubeRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 1.4 * speedMultiplier;
      outerRingRef.current.rotation.x += delta * 0.6;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= delta * 1.8 * speedMultiplier;
      innerRingRef.current.rotation.z -= delta * 0.8;
    }
  });

  const activeScale = (hovered ? 1.12 : 1) + pulse * 0.18;

  return (
    <Float speed={3} rotationIntensity={0.3} floatIntensity={0.6}>
      <group
        scale={activeScale}
        onClick={(e) => {
          e.stopPropagation();
          onPulse();
        }}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Central 3D LinkedIn Cube */}
        <group ref={cubeRef}>
          <RoundedBox args={[1.25, 1.25, 1.25]} radius={0.22} smoothness={4}>
            <meshStandardMaterial
              color={hovered || pulse > 0.1 ? '#004182' : '#0a66c2'}
              roughness={0.2}
              metalness={0.2}
            />
          </RoundedBox>

          {/* Front & Back White "in" Emblem */}
          {[0.65, -0.65].map((zPos, idx) => (
            <group
              key={idx}
              position={[0, 0, zPos]}
              rotation={[0, idx === 1 ? Math.PI : 0, 0]}
            >
              {/* Dot of "i" */}
              <mesh position={[-0.26, 0.26, 0]}>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshStandardMaterial color="#ffffff" />
              </mesh>
              {/* Stem of "i" */}
              <mesh position={[-0.26, -0.1, 0]}>
                <boxGeometry args={[0.16, 0.46, 0.06]} />
                <meshStandardMaterial color="#ffffff" />
              </mesh>
              {/* Left leg of "n" */}
              <mesh position={[0.02, -0.1, 0]}>
                <boxGeometry args={[0.16, 0.46, 0.06]} />
                <meshStandardMaterial color="#ffffff" />
              </mesh>
              {/* Bridge of "n" */}
              <mesh position={[0.16, 0.07, 0]}>
                <boxGeometry args={[0.32, 0.15, 0.06]} />
                <meshStandardMaterial color="#ffffff" />
              </mesh>
              {/* Right leg of "n" */}
              <mesh position={[0.3, -0.1, 0]}>
                <boxGeometry args={[0.16, 0.46, 0.06]} />
                <meshStandardMaterial color="#ffffff" />
              </mesh>
            </group>
          ))}
        </group>

        {/* Inner Orbiting Network Ring */}
        <Torus
          ref={innerRingRef}
          args={[1.35, 0.04, 16, 64]}
          rotation={[Math.PI / 4, 0, 0]}
        >
          <meshStandardMaterial color="#378fe9" roughness={0.25} metalness={0.5} />
        </Torus>

        {/* Outer Orbiting Network Ring */}
        <Torus
          ref={outerRingRef}
          args={[1.7, 0.035, 16, 64]}
          rotation={[-Math.PI / 3, Math.PI / 6, 0]}
        >
          <MeshDistortMaterial
            color="#70b5f9"
            distort={pulse * 0.4}
            speed={4}
            roughness={0.3}
          />
        </Torus>
      </group>
    </Float>
  );
}

const Loader = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [pulse, setPulse] = useState(0);

  const statusMessages = [
    'Connecting to your network...',
    'Loading your professional feed...',
    'Syncing messages & job alerts...',
    'Almost ready...',
  ];

  const currentStatus =
    statusMessages[
      Math.min(
        Math.floor((progress / 100) * statusMessages.length),
        statusMessages.length - 1
      )
    ];

  // Smooth simulated loading progress (or pass a real loading prop instead)
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          if (onFinish) setTimeout(onFinish, 400);
          return 100;
        }
        // Boost progress slightly when user clicks/pulses the 3D object
        const increment = Math.floor(Math.random() * 6) + 2;
        return Math.min(prev + increment, 100);
      });
    }, 180);

    return () => clearInterval(timer);
  }, [onFinish]);

  // Decay the click pulse animation smoothly
  useEffect(() => {
    if (pulse <= 0) return;
    const decay = requestAnimationFrame(() => {
      setPulse((prev) => (prev > 0.01 ? prev * 0.9 : 0));
    });
    return () => cancelAnimationFrame(decay);
  }, [pulse]);

  const handlePulse = () => {
    setPulse(1);
    // Clicking the 3D badge also speeds up loading slightly as a fun interactive reward
    setProgress((prev) => Math.min(prev + 8, 100));
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#f4f2ee] flex flex-col items-center justify-center px-4 select-none">
      {/* Interactive 3D Stage */}
      <div className="w-72 h-72 sm:w-80 sm:h-80 relative">
        <Canvas camera={{ position: [0, 0, 4.6], fov: 45 }}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} />
          <pointLight position={[-4, -4, -4]} intensity={0.7} color="#70b5f9" />

          <InteractiveLoader3D
            progress={progress}
            pulse={pulse}
            onPulse={handlePulse}
          />

          <Sparkles
            count={30}
            scale={5}
            size={2.5}
            speed={0.5 + pulse * 2}
            color="#0a66c2"
          />

          <OrbitControls enableZoom={false} enablePan={false} />
        </Canvas>
      </div>

      {/* LinkedIn-Style Progress Bar & Dynamic Status */}
      <div className="w-full max-w-xs text-center mt-2">
        <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-[#0a66c2] rounded-full transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-sm font-medium text-gray-800">{currentStatus}</p>
        <p className="text-xs text-gray-500 mt-1">
          {progress}% • Drag to spin or click to boost
        </p>
      </div>
    </div>
  );
};

export default Loader;