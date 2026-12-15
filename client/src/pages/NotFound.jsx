import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, RoundedBox, Torus } from '@react-three/drei';
import {
  ArrowLeft,
  RefreshCw,
  Stamp,
  Terminal,
  Trophy,
  Crosshair,
  Sparkles,
} from 'lucide-react';

const REJECTION_SLIPS = [
  {
    code: 'REF-404-GHOSTED',
    role: 'Requested Webpage (Senior Route)',
    reason:
      'While your URL’s syntax was impressive, we decided to move forward with a page that actually exists in our router.',
    status: 'ARCHIVED',
  },
  {
    code: 'REF-404-SABBATICAL',
    role: 'Target Component',
    reason:
      'This route resigned effective immediately to pursue a full-time career as a blank screen.',
    status: 'ON LEAVE',
  },
  {
    code: 'REF-404-COFFEE',
    role: 'Missing Endpoint',
    reason:
      'We kept your URL on file, mostly because we forgot to delete the broken link from the footer.',
    status: 'UNAVAILABLE',
  },
  {
    code: 'REF-404-SYNERGY',
    role: '404 Experience Lead',
    reason:
      'After 7 rounds of technical interviews, this webpage failed the whiteboard test and vanished.',
    status: 'REJECTED',
  },
];

// Previous 3D LinkedIn "in" Badge Cube
function LinkedInBadgeSculpture({ impulse, onPoke }) {
  const groupRef = useRef();
  const ringRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (0.65 + impulse * 8);
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.9) * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * (0.9 + impulse * 3);
      ringRef.current.rotation.x += delta * 0.4;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.4} floatIntensity={0.8}>
      <group
        ref={groupRef}
        scale={hovered ? 1.12 : 1}
        onClick={(e) => {
          e.stopPropagation();
          onPoke();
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
        {/* Central LinkedIn Blue 3D Badge Cube */}
        <RoundedBox args={[1.45, 1.45, 1.45]} radius={0.23} smoothness={4}>
          <meshStandardMaterial
            color={hovered ? '#004182' : '#0a66c2'}
            roughness={0.25}
            metalness={0.15}
          />
        </RoundedBox>

        {/* White 3D "in" Emblem on Front & Back */}
        {[0.75, -0.75].map((zPos, idx) => (
          <group key={idx} position={[0, 0, zPos]} rotation={[0, idx === 1 ? Math.PI : 0, 0]}>
            <mesh position={[-0.3, 0.3, 0]}>
              <sphereGeometry args={[0.115, 16, 16]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
            <mesh position={[-0.3, -0.1, 0]}>
              <boxGeometry args={[0.19, 0.52, 0.08]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
            <mesh position={[0.02, -0.1, 0]}>
              <boxGeometry args={[0.19, 0.52, 0.08]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
            <mesh position={[0.19, 0.08, 0]}>
              <boxGeometry args={[0.38, 0.17, 0.08]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
            <mesh position={[0.34, -0.1, 0]}>
              <boxGeometry args={[0.19, 0.52, 0.08]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}

        {/* Orbiting Broken Connection Ring */}
        <Torus ref={ringRef} args={[1.55, 0.05, 16, 64]} rotation={[Math.PI / 3, 0, 0]}>
          <meshStandardMaterial color="#70b5f9" roughness={0.3} metalness={0.5} />
        </Torus>
      </group>
    </Float>
  );
}

const NotFound = () => {
  const [slipIndex, setSlipIndex] = useState(0);
  const [stampAnim, setStampAnim] = useState(false);
  const [impulse, setImpulse] = useState(0);

  // Mini-game state: "Catch the stray missing-route.jsx bug"
  const [huntActive, setHuntActive] = useState(false);
  const [bugPos, setBugPos] = useState({ top: '22%', left: '58%' });
  const [caughtCount, setCaughtCount] = useState(0);

  const triggerNewExcuse = () => {
    setSlipIndex((prev) => (prev + 1) % REJECTION_SLIPS.length);
    setStampAnim(true);
    setImpulse(1);
    setTimeout(() => setStampAnim(false), 350);
    setTimeout(() => setImpulse(0), 600);
  };

  const dodgeBug = () => {
    const top = `${15 + Math.floor(Math.random() * 65)}%`;
    const left = `${15 + Math.floor(Math.random() * 65)}%`;
    setBugPos({ top, left });
  };

  const catchBug = () => {
    setCaughtCount((c) => c + 1);
    setImpulse(1.2);
    setTimeout(() => setImpulse(0), 600);
    dodgeBug();
  };

  const currentSlip = REJECTION_SLIPS[slipIndex];

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] w-full bg-[#f4f2ee] text-slate-900 flex flex-col lg:flex-row overflow-hidden select-none">
      {/* Giant Background Watermark Typography */}
      <div className="pointer-events-none fixed inset-0 flex items-center justify-center opacity-[0.035] overflow-hidden z-0">
        <span className="text-[22rem] sm:text-[30rem] font-black tracking-tighter text-slate-950">
          404
        </span>
      </div>

      {/* Playable Stray Route Mini-Game Target */}
      {huntActive && (
        <button
          type="button"
          onMouseEnter={dodgeBug}
          onClick={catchBug}
          style={{
            top: bugPos.top,
            left: bugPos.left,
            transition: 'top 0.28s cubic-bezier(0.22, 1, 0.36, 1), left 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="fixed z-40 bg-slate-900 text-white text-xs font-mono px-3 py-1.5 rounded-full shadow-lg border border-white/20 flex items-center gap-1.5 cursor-pointer hover:bg-[#0a66c2]"
        >
          <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
          missing-route.jsx
        </button>
      )}

      {/* LEFT HALF: Interactive 3D Logo Stage */}
      <div className="relative z-10 flex-1 flex flex-col justify-between p-8 sm:p-12 lg:p-16">
        <div className="flex items-center justify-between max-w-xl">
          <div className="inline-flex items-center gap-2 bg-white/90 border border-slate-200/80 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 shadow-2xs">
            <Terminal className="w-3.5 h-3.5 text-[#0a66c2]" />
            <span>HTTP 404 • Dead End</span>
          </div>

          <button
            type="button"
            onClick={() => setHuntActive((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full border transition cursor-pointer ${
              huntActive
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white/90 text-slate-700 border-slate-200/80 hover:border-slate-400'
            }`}
          >
            <Crosshair className="w-3.5 h-3.5" />
            {huntActive ? `Hunting (${caughtCount} caught)` : 'Hunt Missing Route'}
          </button>
        </div>

        {/* 3D Interactive Canvas */}
        <div className="my-6 lg:my-0 w-full max-w-xl h-72 sm:h-80 relative">
          <Canvas camera={{ position: [0, 0, 4.6], fov: 45 }}>
            <ambientLight intensity={1} />
            <directionalLight position={[5, 6, 5]} intensity={1.6} />
            <pointLight position={[-5, -4, -4]} intensity={0.8} color="#70b5f9" />

            <LinkedInBadgeSculpture
              impulse={impulse}
              onPoke={triggerNewExcuse}
            />

            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>

          <p className="text-center text-xs text-slate-500 mt-1">
            Drag to rotate • Click the 3D logo to spin it
          </p>
        </div>

        {/* Bottom Mini Achievement Badge */}
        <div className="flex items-center justify-between text-xs text-slate-500 max-w-xl">
          {caughtCount > 0 ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
              <Trophy className="w-3.5 h-3.5 text-amber-600" />
              Unlocked: 10x Route Hunter ({caughtCount})
            </span>
          ) : (
            <span>Tip: Enable “Hunt Missing Route” above if you’re bored</span>
          )}
          <span className="hidden sm:inline">LinkedIn • 404</span>
        </div>
      </div>

      {/* RIGHT HALF: Editorial Corporate Rejection Slip */}
      <div className="relative z-10 w-full lg:w-[490px] xl:w-[530px] bg-white border-t lg:border-t-0 lg:border-l border-slate-200/80 p-8 sm:p-12 flex flex-col justify-center">
        <div className="max-w-md w-full mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0a66c2] mb-2">
            Page Not Found
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
            We regret to inform you…
          </h1>
          <p className="text-sm text-slate-600 mt-2 mb-6">
            The URL you requested did not make it past our initial screening round.
          </p>

          {/* Interactive Official-Looking HR Rejection Slip */}
          <div className="relative bg-[#fbfcfd] border border-slate-200 rounded-2xl p-6 mb-6 shadow-2xs overflow-hidden">
            <div
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-[10px] font-mono font-bold tracking-widest uppercase mb-4 transition-transform duration-300 ${
                stampAnim ? 'scale-125 -rotate-3' : 'scale-100 rotate-0'
              } bg-rose-50 border-rose-200 text-rose-700`}
            >
              <Stamp className="w-3 h-3" />
              {currentSlip.status}
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-400 font-mono text-[11px]">
                <span>CASE ID</span>
                <span>{currentSlip.code}</span>
              </div>
              <div className="flex justify-between text-slate-700 font-semibold">
                <span>POSITION</span>
                <span>{currentSlip.role}</span>
              </div>
            </div>

            <hr className="my-4 border-slate-200/80" />

            <p className="text-sm text-slate-700 leading-relaxed">
              “{currentSlip.reason}”
            </p>

            <button
              type="button"
              onClick={triggerNewExcuse}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0a66c2] hover:text-[#004182] cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${stampAnim ? 'animate-spin' : ''}`} />
              Generate another corporate excuse
            </button>
          </div>

          {/* Primary Navigation Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Link
              to="/"
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 bg-[#0a66c2] hover:bg-[#004182] text-white font-semibold text-sm py-3 px-6 rounded-full transition shadow-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home Feed
            </Link>

            <Link
              to="/network"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 border border-slate-300 hover:border-slate-800 text-slate-700 hover:text-slate-950 font-semibold text-sm py-3 px-5 rounded-full transition"
            >
              <Sparkles className="w-4 h-4 text-[#0a66c2]" />
              My Network
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;