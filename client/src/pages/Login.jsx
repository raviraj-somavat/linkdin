import React, { useContext, useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  ShieldAlert,
  Radio,
  RotateCw,
  QrCode,
  AlertTriangle,
  AlertCircle,
  X,
  Wifi,
} from 'lucide-react';
import axios from 'axios';
import { AuthDataContext } from '../context/AuthContext';
import { UserContext } from '../context/UserContext';

// 1. High-DPI Interactive Particle Constellation (Reacts to Login Errors too!)
function FullWindowNetworkCanvas({ onWaveTrigger, hasError }) {
  const canvasRef = useRef(null);
  const hasErrorRef = useRef(hasError);

  useEffect(() => {
    hasErrorRef.current = hasError;
  }, [hasError]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    const dpr = window.devicePixelRatio || 1;

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const mouse = { x: null, y: null, radius: 185 };
    const ripples = [];

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const handleClick = (e) => {
      if (e.target.closest('form') || e.target.closest('button')) return;

      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 8,
        alpha: 0.75,
        isError: hasErrorRef.current,
      });
      if (onWaveTrigger) onWaveTrigger();

      particles.forEach((p) => {
        const dx = p.x - e.clientX;
        const dy = p.y - e.clientY;
        const dist = Math.hypot(dx, dy);
        if (dist < 220 && dist > 0) {
          const force = (1 - dist / 220) * 6;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('click', handleClick);

    const particleCount = Math.min(100, Math.floor((window.innerWidth * window.innerHeight) / 13500));
    const particles = Array.from({ length: particleCount }, () => {
      const baseVx = (Math.random() - 0.5) * 0.7;
      const baseVy = (Math.random() - 0.5) * 0.7;
      return {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: baseVx,
        vy: baseVy,
        baseVx,
        baseVy,
        size: Math.random() * 2.4 + 1.6,
        pulseOffset: Math.random() * Math.PI * 2,
      };
    });

    let frame = 0;

    const animate = () => {
      frame += 0.03;
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      // Switch particle palette to crimson when an authentication error is active
      const rgb = hasErrorRef.current ? '220, 38, 38' : '10, 102, 194';

      for (let r = ripples.length - 1; r >= 0; r--) {
        const rip = ripples[r];
        rip.radius += 6;
        rip.alpha -= 0.014;
        if (rip.alpha <= 0) {
          ripples.splice(r, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rip.isError ? '220, 38, 38' : rgb}, ${rip.alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      particles.forEach((p, i) => {
        p.vx += (p.baseVx - p.vx) * 0.03;
        p.vy += (p.baseVy - p.vy) * 0.03;

        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distMouse = Math.hypot(dx, dy);
          if (distMouse < mouse.radius && distMouse > 25) {
            p.x += (dx / distMouse) * 0.65;
            p.y += (dy / distMouse) * 0.65;
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) {
          p.vx *= -1;
          p.baseVx *= -1;
        }
        if (p.y < 0 || p.y > height) {
          p.vy *= -1;
          p.baseVy *= -1;
        }

        const dynamicSize = p.size + Math.sin(frame + p.pulseOffset) * 0.4;

        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, dynamicSize), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, 0.55)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 145) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${rgb}, ${0.22 * (1 - dist / 145)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const distMouse = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (distMouse < mouse.radius) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${rgb}, ${0.55 * (1 - distMouse / mouse.radius)})`;
            ctx.lineWidth = 1.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleClick);
    };
  }, [onWaveTrigger]);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />;
}

// 2. Interactive 3D-Tilt & Flippable Live Member Pass (Shifts to Crimson Alert on Error)
const PASS_THEMES = {
  classic: {
    label: 'LinkedIn Blue',
    gradient: 'from-[#0a66c2] via-[#004182] to-[#07264a]',
    accent: 'text-sky-300',
    badgeBg: 'bg-white text-[#0a66c2]',
  },
  obsidian: {
    label: 'Executive Dark',
    gradient: 'from-slate-900 via-slate-800 to-[#0a66c2]',
    accent: 'text-amber-300',
    badgeBg: 'bg-amber-400 text-slate-950',
  },
  emerald: {
    label: 'Verified Pro',
    gradient: 'from-teal-800 via-[#004182] to-slate-900',
    accent: 'text-emerald-300',
    badgeBg: 'bg-emerald-300 text-slate-950',
  },
};

function LiveMemberPass({ email, isPasswordFocused, loading, error, shakeKey }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const [isFlipped, setIsFlipped] = useState(false);
  const [themeKey, setThemeKey] = useState('classic');

  const hasError = Boolean(error);
  const theme = PASS_THEMES[themeKey];
  const activeGradient = hasError
    ? 'from-red-700 via-rose-800 to-slate-950'
    : theme.gradient;

  const handleMouseMove = (e) => {
    if (isFlipped) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    setTilt({
      rotateX: ((y - centerY) / centerY) * -14,
      rotateY: ((x - centerX) / centerX) * 14,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  const handle = email ? email.split('@')[0] : 'your.name';
  const displayName = handle
    .split(/[._-]/)
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ''))
    .join(' ');
  const initials =
    displayName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'IN';

  const tokenSeed = (email || 'linkedin2026')
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  return (
    <div key={shakeKey} className={`w-full max-w-sm ${hasError ? 'animate-shake' : ''}`}>
      {/* Theme Swatches & Flip Controls */}
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          {Object.entries(PASS_THEMES).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => setThemeKey(key)}
              title={item.label}
              className={`w-5 h-5 rounded-full bg-gradient-to-br ${item.gradient} border-2 transition-transform cursor-pointer ${
                themeKey === key && !hasError
                  ? 'border-gray-900 scale-115 shadow-sm'
                  : 'border-white opacity-75 hover:opacity-100'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
            setIsFlipped((prev) => !prev);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-[#0a66c2] bg-white/80 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white shadow-xs transition cursor-pointer"
        >
          <RotateCw className="w-3 h-3" />
          {isFlipped ? 'Front Pass' : 'Flip Pass'}
        </button>
      </div>

      {/* 3D Perspective Container */}
      <div style={{ perspective: '1200px' }} className="w-full h-[228px]">
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={() => setIsFlipped((prev) => !prev)}
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped
              ? 'rotateY(180deg)'
              : `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
            transition:
              tilt.rotateX === 0
                ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
                : 'transform 0.08s ease-out',
          }}
          className="relative w-full h-full cursor-pointer select-none"
        >
          {/* FRONT FACE */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className={`absolute inset-0 rounded-2xl p-7 text-white shadow-2xl overflow-hidden bg-gradient-to-br ${activeGradient} border ${
              hasError ? 'border-red-300/50' : 'border-white/25'
            } flex flex-col justify-between transition-colors duration-300`}
          >
            {/* Holographic Glare */}
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.85), transparent 60%)`,
              }}
            />

            {/* Top Row */}
            <div className="flex items-center justify-between relative z-10">
              <div
                className={`${
                  hasError ? 'bg-white text-red-700' : theme.badgeBg
                } font-extrabold text-xl px-2 py-0.5 rounded-[4px] leading-none transition-colors`}
              >
                in
              </div>
              <span className="text-[11px] uppercase tracking-widest text-blue-100 font-semibold flex items-center gap-1.5">
                {hasError ? (
                  <>
                    <ShieldAlert className="w-4 h-4 text-rose-200 animate-pulse" />
                    Access Denied
                  </>
                ) : isPasswordFocused ? (
                  <>
                    <ShieldCheck className="w-4 h-4 text-emerald-300" />
                    Encrypted
                  </>
                ) : (
                  <>
                    <Sparkles className={`w-4 h-4 ${theme.accent}`} />
                    Member Pass
                  </>
                )}
              </span>
            </div>

            {/* Center User Preview */}
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-15 h-15 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-2xl font-bold tracking-wide shrink-0">
                {hasError ? '!' : initials}
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-lg truncate">
                  {hasError ? 'Verification Failed' : displayName || 'Network Member'}
                </p>
                <p className="text-xs text-blue-100/90 truncate">
                  {hasError ? error : email || 'Type email to preview your pass'}
                </p>
              </div>
            </div>

            {/* Bottom Status Row */}
            <div className="pt-3.5 border-t border-white/15 flex items-center justify-between text-xs text-blue-100 relative z-10">
              <span className="tracking-wider uppercase text-[10px] text-blue-200 flex items-center gap-1">
                <Wifi className="w-3 h-3" /> {hasError ? 'Retry Required' : 'NFC Ready'}
              </span>
              <span className="flex items-center gap-2 font-medium">
                <span
                  className={`w-2 h-2 rounded-full ${
                    hasError
                      ? 'bg-rose-300 animate-ping'
                      : loading
                      ? 'bg-amber-400 animate-ping'
                      : isPasswordFocused
                      ? 'bg-emerald-400'
                      : 'bg-sky-300 animate-pulse'
                  }`}
                />
                {hasError
                  ? 'Credentials Mismatch'
                  : loading
                  ? 'Authenticating...'
                  : isPasswordFocused
                  ? 'Vault Locked'
                  : 'Ready to Connect'}
              </span>
            </div>
          </div>

          {/* BACK FACE */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
            className={`absolute inset-0 rounded-2xl p-6 text-white shadow-2xl overflow-hidden bg-gradient-to-bl ${activeGradient} border border-white/25 flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-widest text-blue-200 font-semibold">
                Digital Access Key
              </span>
              <QrCode className="w-5 h-5 text-white/80" />
            </div>

            <div className="my-2 bg-white/10 backdrop-blur-sm rounded-xl p-3.5 border border-white/15">
              <div className="flex items-center justify-between h-10 gap-1">
                {Array.from({ length: 24 }).map((_, idx) => {
                  const barHeight = 40 + ((tokenSeed * (idx + 3)) % 60);
                  return (
                    <span
                      key={idx}
                      style={{ height: `${barHeight}%` }}
                      className="flex-1 bg-white/85 rounded-full transition-all duration-300"
                    />
                  );
                })}
              </div>
              <p className="text-[10px] font-mono text-center text-blue-100 mt-2 tracking-widest">
                ID-{tokenSeed.toString(16).toUpperCase().padStart(6, '0')} • @{handle}
              </p>
            </div>

            <p className="text-[11px] text-center text-blue-200">
              Click card again to return to front
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const Login = () => {
  const navigate = useNavigate();
  const { serverUrl } = useContext(AuthDataContext);
  const userContext = useContext(UserContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [capsLockOn, setCapsLockOn] = useState(false);
  const [waveCount, setWaveCount] = useState(0);

  const handleKeyEvent = (e) => {
    if (e.getModifierState) {
      setCapsLockOn(e.getModifierState('CapsLock'));
    }
  };

  const triggerError = (message) => {
    setError(message);
    setShakeKey((prev) => prev + 1); // Retriggers shake animation even on consecutive errors
  };

  const HandleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      const response = await axios.post(
        `${serverUrl}/api/auth/login`,
        { email, password },
        { withCredentials: true }
      );

      if (response.data?.user && userContext?.setUserData) {
        userContext.setUserData(response.data.user);
      } else if (userContext?.getCurrentUser) {
        await userContext.getCurrentUser();
      }

      setEmail('');
      setPassword('');
      navigate('/');
    } catch (err) {
      triggerError(
        err.response?.data?.message || 'Incorrect email or password. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`relative min-h-screen w-full transition-colors duration-500 ${
        error
          ? 'bg-gradient-to-br from-rose-50 via-[#f4f2ee] to-red-100/60'
          : 'bg-gradient-to-br from-[#eef3f8] via-[#f4f2ee] to-[#e3ecf5]'
      } flex flex-col lg:flex-row overflow-hidden`}
    >
      {/* Inline Keyframe for Error Shake */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-6px); }
          40%, 80% { transform: translateX(6px); }
        }
        .animate-shake {
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}</style>

      {/* Full-Window High-DPI Interactive Particle Canvas */}
      <FullWindowNetworkCanvas
        hasError={Boolean(error)}
        onWaveTrigger={() => setWaveCount((c) => c + 1)}
      />

      {/* Left Expansive Interactive Stage */}
      <div className="relative z-10 flex-1 flex flex-col justify-between p-8 sm:p-12 lg:p-16">
        <div className="flex flex-wrap items-center justify-between gap-3 max-w-xl">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div
              className={`${
                error ? 'bg-red-600' : 'bg-[#0a66c2] group-hover:bg-[#004182]'
              } text-white font-bold text-2xl px-2 py-0.5 rounded-[4px] leading-none transition-colors`}
            >
              in
            </div>
            <span className="text-sm font-semibold text-gray-700 flex items-center gap-1.5 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full border border-white shadow-xs">
              <Radio
                className={`w-3.5 h-3.5 animate-pulse ${
                  error ? 'text-red-600' : 'text-[#0a66c2]'
                }`}
              />
              {error ? 'Authentication Alert' : 'Interactive Network'}
            </span>
          </Link>

          {waveCount > 0 && (
            <span className="text-xs font-semibold text-[#0a66c2] bg-blue-50/90 border border-blue-200 px-3 py-1 rounded-full">
              {waveCount} {waveCount === 1 ? 'pulse' : 'pulses'} broadcast
            </span>
          )}
        </div>

        <div className="my-10 lg:my-0 flex flex-col items-center lg:items-start max-w-xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight text-center lg:text-left mb-3">
            Welcome back to your{' '}
            <span className={error ? 'text-red-600' : 'text-[#0a66c2]'}>
              professional world.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-gray-600 text-center lg:text-left mb-7">
            Move your cursor to attract nodes, click the canvas to send a shockwave, or click your Member Pass to flip it.
          </p>

          <LiveMemberPass
            email={email}
            isPasswordFocused={isPasswordFocused}
            loading={loading}
            error={error}
            shakeKey={shakeKey}
          />
        </div>

        <div className="hidden lg:flex items-center justify-between text-xs text-gray-500 max-w-xl">
          <span>Tip: Switch card themes above or click the pass to inspect your access key</span>
          <span>LinkedIn • 2026</span>
        </div>
      </div>

      {/* Right Full-Height Frosted Glass Sign-In Sidebar */}
      <div className="relative z-10 w-full lg:w-[460px] xl:w-[500px] bg-white/90 backdrop-blur-xl border-t lg:border-t-0 lg:border-l border-white/80 shadow-2xl p-8 sm:p-12 flex flex-col justify-center">
        <div key={shakeKey} className={`max-w-sm w-full mx-auto ${error ? 'animate-shake' : ''}`}>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Sign in</h1>
          <p className="text-sm text-gray-600 mt-1.5 mb-6">
            Enter your details to access your feed and connections
          </p>

          {/* Interactive Dismissible Error Alert Banner */}
          {error && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 px-3.5 py-3 rounded-xl text-xs shadow-xs"
            >
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-semibold text-red-800">Sign-in unsuccessful</p>
                <p className="mt-0.5 text-red-600">{error}</p>
              </div>
              <button
                type="button"
                onClick={() => setError(null)}
                aria-label="Dismiss error"
                className="text-red-400 hover:text-red-700 p-0.5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <form className="flex flex-col gap-5" onSubmit={HandleLogin}>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
                    error ? 'text-red-400' : 'text-gray-400'
                  }`}
                />
                <input
                  type="email"
                  value={email}
                  required
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="you@example.com"
                  className={`w-full bg-white border rounded-xl py-3 pl-10 pr-3 text-sm text-gray-900 focus:outline-none focus:ring-2 transition ${
                    error
                      ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20'
                      : 'border-gray-300 focus:border-[#0a66c2] focus:ring-[#0a66c2]/20'
                  }`}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-gray-700">
                  Password
                </label>
                {capsLockOn && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600">
                    <AlertTriangle className="w-3 h-3" /> Caps Lock is on
                  </span>
                )}
              </div>
              <div className="relative">
                <Lock
                  className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
                    error ? 'text-red-400' : 'text-gray-400'
                  }`}
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  required
                  onKeyDown={handleKeyEvent}
                  onKeyUp={handleKeyEvent}
                  onFocus={() => setIsPasswordFocused(true)}
                  onBlur={() => setIsPasswordFocused(false)}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="••••••••"
                  className={`w-full bg-white border rounded-xl py-3 pl-10 pr-12 text-sm text-gray-900 focus:outline-none focus:ring-2 transition ${
                    error
                      ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20'
                      : 'border-gray-300 focus:border-[#0a66c2] focus:ring-[#0a66c2]/20'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#0a66c2] p-1 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full bg-[#0a66c2] hover:bg-[#004182] disabled:bg-blue-300 text-white font-semibold py-3 px-4 rounded-full transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg cursor-pointer"
            >
              {loading ? 'Signing in...' : 'Sign in'}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>

            <p className="text-sm text-gray-600 text-center mt-4">
              New to LinkedIn?{' '}
              <Link to="/signup" className="text-[#0a66c2] font-semibold hover:underline">
                Join now
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;