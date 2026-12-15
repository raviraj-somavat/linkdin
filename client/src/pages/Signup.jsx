import React, { useContext, useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  AtSign,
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

// 1. High-DPI Interactive Particle Constellation + Click Shockwaves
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

// 2. Interactive 3D-Tilt & Flippable Live Member Pass (Live-Mints User Details!)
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

function LiveMemberPass({
  firstName,
  lastName,
  username,
  email,
  isPasswordFocused,
  loading,
  error,
  shakeKey,
}) {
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

  // Live name, handle & initials from signup inputs
  const fullName = `${firstName || ''} ${lastName || ''}`.trim() || 'Future Member';
  const cleanHandle = (username || email.split('@')[0] || 'your.handle').replace(/^@/, '');
  const initials =
    `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase() ||
    cleanHandle.slice(0, 2).toUpperCase() ||
    'IN';

  const tokenSeed = (username || email || 'newmember2026')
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
      <div style={{ perspective: '1200px' }} className="w-full h-[232px]">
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
                    Registration Alert
                  </>
                ) : isPasswordFocused ? (
                  <>
                    <ShieldCheck className="w-4 h-4 text-emerald-300" />
                    Securing Pass
                  </>
                ) : (
                  <>
                    <Sparkles className={`w-4 h-4 ${theme.accent}`} />
                    New Member Pass
                  </>
                )}
              </span>
            </div>

            {/* Center Live Identity Preview */}
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-15 h-15 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-2xl font-bold tracking-wide shrink-0">
                {hasError ? '!' : initials}
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-lg truncate">
                  {hasError ? 'Unable to Create Pass' : fullName}
                </p>
                <p className="text-xs text-blue-100/90 truncate">
                  {hasError ? error : `@${cleanHandle}`}
                </p>
                {!hasError && email && (
                  <p className="text-[11px] text-blue-200/80 truncate mt-0.5">{email}</p>
                )}
              </div>
            </div>

            {/* Bottom Status Row */}
            <div className="pt-3.5 border-t border-white/15 flex items-center justify-between text-xs text-blue-100 relative z-10">
              <span className="tracking-wider uppercase text-[10px] text-blue-200 flex items-center gap-1">
                <Wifi className="w-3 h-3" /> {hasError ? 'Check Fields' : 'Live Preview'}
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
                  ? 'Action Needed'
                  : loading
                  ? 'Minting Pass...'
                  : isPasswordFocused
                  ? 'Vault Locked'
                  : 'Ready to Join'}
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
                Member Access Key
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
                ID-{tokenSeed.toString(16).toUpperCase().padStart(6, '0')} • @{cleanHandle}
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

const Signup = () => {
  const { serverUrl } = useContext(AuthDataContext);
  const userContext = useContext(UserContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [capsLockOn, setCapsLockOn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [shakeKey, setShakeKey] = useState(0);
  const [waveCount, setWaveCount] = useState(0);

  const handleKeyEvent = (e) => {
    if (e.getModifierState) {
      setCapsLockOn(e.getModifierState('CapsLock'));
    }
  };

  // Password strength score (0-4) matching schema minlength: 6
  const getPasswordStrength = (pwd) => {
    if (!pwd) return 0;
    let score = 0;
    if (pwd.length >= 6) score++;
    if (pwd.length >= 10) score++;
    if (/[A-Z]/.test(pwd) && /[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    return score;
  };

  const strength = getPasswordStrength(password);
  const strengthLabels = ['Too short (min 6)', 'Fair', 'Good', 'Strong', 'Excellent'];
  const strengthColors = [
    'bg-red-400',
    'bg-amber-400',
    'bg-yellow-400',
    'bg-sky-500',
    'bg-emerald-500',
  ];

  const triggerError = (message) => {
    setError(message);
    setShakeKey((prev) => prev + 1);
  };

  const HandleSignup = async (e) => {
    e.preventDefault();

    if (password.length < 6) {
      triggerError('Password must be at least 6 characters long.');
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await axios.post(
        `${serverUrl}/api/auth/signup`,
        {
          username: username.trim(),
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          password,
        },
        { withCredentials: true }
      );

      // Sync UserContext immediately so Navbar & ProfileDropdown populate on redirect
      if (response.data?.user && userContext?.setUserData) {
        userContext.setUserData(response.data.user);
      } else if (userContext?.getCurrentUser) {
        await userContext.getCurrentUser();
      }

      setUsername('');
      setFirstName('');
      setLastName('');
      setEmail('');
      setPassword('');
      navigate('/');
    } catch (err) {
      // Safely extract string message even if backend returns a JSON object
      const errData = err.response?.data;
      const msg =
        typeof errData === 'string'
          ? errData
          : errData?.message || err.message || 'Signup failed. Please try again.';
      triggerError(msg);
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
        {/* Top Brand & Live Wave Telemetry */}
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
              {error ? 'Registration Alert' : 'Interactive Network'}
            </span>
          </Link>

          {waveCount > 0 && (
            <span className="text-xs font-semibold text-[#0a66c2] bg-blue-50/90 border border-blue-200 px-3 py-1 rounded-full">
              {waveCount} {waveCount === 1 ? 'pulse' : 'pulses'} broadcast
            </span>
          )}
        </div>

        {/* Center Live-Minting 3D-Tilt Member Pass */}
        <div className="my-10 lg:my-0 flex flex-col items-center lg:items-start max-w-xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight text-center lg:text-left mb-3">
            Make the most of your{' '}
            <span className={error ? 'text-red-600' : 'text-[#0a66c2]'}>
              professional life.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-gray-600 text-center lg:text-left mb-7">
            Watch your Member Pass mint live as you fill in your details—tilt it, customize its finish, or flip it to inspect your key.
          </p>

          <LiveMemberPass
            firstName={firstName}
            lastName={lastName}
            username={username}
            email={email}
            isPasswordFocused={isPasswordFocused}
            loading={loading}
            error={error}
            shakeKey={shakeKey}
          />
        </div>

        {/* Bottom Interactive Hint */}
        <div className="hidden lg:flex items-center justify-between text-xs text-gray-500 max-w-xl">
          <span>Tip: Click anywhere on the background to pulse the network</span>
          <span>LinkedIn • 2026</span>
        </div>
      </div>

      {/* Right Full-Height Frosted Glass Sign-Up Sidebar */}
      <div className="relative z-10 w-full lg:w-[480px] xl:w-[520px] bg-white/90 backdrop-blur-xl border-t lg:border-t-0 lg:border-l border-white/80 shadow-2xl p-8 sm:p-10 flex flex-col justify-center overflow-y-auto">
        <div key={shakeKey} className={`max-w-sm w-full mx-auto ${error ? 'animate-shake' : ''}`}>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Join now</h1>
          <p className="text-sm text-gray-600 mt-1 mb-5">
            Create your professional identity in seconds
          </p>

          {/* Interactive Dismissible Error Alert Banner */}
          {error && (
            <div
              role="alert"
              className="mb-4 flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 px-3.5 py-2.5 rounded-xl text-xs shadow-xs"
            >
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-semibold text-red-800">Could not create account</p>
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

          <form className="flex flex-col gap-3.5" onSubmit={HandleSignup}>
            {/* First & Last Name Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  First Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={firstName}
                    required
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="First Name"
                    className="w-full bg-white border border-gray-300 rounded-xl py-2.5 pl-9 pr-3 text-sm text-gray-900 focus:outline-none focus:border-[#0a66c2] focus:ring-2 focus:ring-[#0a66c2]/20 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Last Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={lastName}
                    required
                    onChange={(e) => {
                      setLastName(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Last Name"
                    className="w-full bg-white border border-gray-300 rounded-xl py-2.5 pl-9 pr-3 text-sm text-gray-900 focus:outline-none focus:border-[#0a66c2] focus:ring-2 focus:ring-[#0a66c2]/20 transition"
                  />
                </div>
              </div>
            </div>

            {/* Username */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Username
              </label>
              <div className="relative">
                <AtSign className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={username}
                  required
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Username (no spaces)"
                  className="w-full bg-white border border-gray-300 rounded-xl py-2.5 pl-10 pr-3 text-sm text-gray-900 focus:outline-none focus:border-[#0a66c2] focus:ring-2 focus:ring-[#0a66c2]/20 transition"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  required
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="you@example.com"
                  className="w-full bg-white border border-gray-300 rounded-xl py-2.5 pl-10 pr-3 text-sm text-gray-900 focus:outline-none focus:border-[#0a66c2] focus:ring-2 focus:ring-[#0a66c2]/20 transition"
                />
              </div>
            </div>

            {/* Password + Live Strength Bar */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-gray-700">
                  Password (6+ characters)
                </label>
                {capsLockOn && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600">
                    <AlertTriangle className="w-3 h-3" /> Caps Lock
                  </span>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  required
                  minLength={6}
                  onKeyDown={handleKeyEvent}
                  onKeyUp={handleKeyEvent}
                  onFocus={() => setIsPasswordFocused(true)}
                  onBlur={() => setIsPasswordFocused(false)}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="••••••••"
                  className="w-full bg-white border border-gray-300 rounded-xl py-2.5 pl-10 pr-12 text-sm text-gray-900 focus:outline-none focus:border-[#0a66c2] focus:ring-2 focus:ring-[#0a66c2]/20 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#0a66c2] p-1 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password Strength Meter */}
              {password.length > 0 && (
                <div className="mt-2">
                  <div className="flex gap-1 h-1">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className={`flex-1 rounded-full transition-colors duration-300 ${
                          strength >= level ? strengthColors[strength] : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Strength: <span className="font-semibold text-gray-700">{strengthLabels[strength]}</span>
                  </p>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full bg-[#0a66c2] hover:bg-[#004182] disabled:bg-blue-300 text-white font-semibold py-3 px-4 rounded-full transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg cursor-pointer"
            >
              {loading ? 'Creating account...' : 'Agree & Join'}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>

            <p className="text-sm text-gray-600 text-center mt-3">
              Already on LinkedIn?{' '}
              <Link to="/login" className="text-[#0a66c2] font-semibold hover:underline">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;