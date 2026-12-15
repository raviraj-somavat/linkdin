import React, { useRef, useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Float } from '@react-three/drei';
import { 
  Search, 
  Home, 
  Users, 
  Briefcase, 
  MessageSquare, 
  Bell 
} from 'lucide-react';
import { UserContext } from '../context/UserContext';
import ProfileDropdown from './ProfileDropdown';

// Moving 3D LinkedIn Badge for the Navbar
function MovingLogo3D() {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * (hovered ? 3.5 : 1.1);
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 2) * 0.18;
    }
  });

  return (
    <Float speed={3} rotationIntensity={0.2} floatIntensity={0.3}>
      <group
        ref={meshRef}
        scale={hovered ? 1.12 : 1}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* LinkedIn Blue 3D Rounded Cube */}
        <RoundedBox args={[1.6, 1.6, 1.6]} radius={0.26} smoothness={4}>
          <meshStandardMaterial
            color={hovered ? '#004182' : '#0a66c2'}
            roughness={0.25}
            metalness={0.15}
          />
        </RoundedBox>

        {/* White 3D "in" Letters on Front & Back */}
        {[0.82, -0.82].map((zPos, idx) => (
          <group
            key={idx}
            position={[0, 0, zPos]}
            rotation={[0, idx === 1 ? Math.PI : 0, 0]}
          >
            {/* Dot of "i" */}
            <mesh position={[-0.34, 0.34, 0]}>
              <sphereGeometry args={[0.13, 16, 16]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
            {/* Stem of "i" */}
            <mesh position={[-0.34, -0.12, 0]}>
              <boxGeometry args={[0.21, 0.6, 0.08]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
            {/* Left leg of "n" */}
            <mesh position={[0.02, -0.12, 0]}>
              <boxGeometry args={[0.21, 0.6, 0.08]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
            {/* Top bridge of "n" */}
            <mesh position={[0.21, 0.1, 0]}>
              <boxGeometry args={[0.42, 0.2, 0.08]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
            {/* Right leg of "n" */}
            <mesh position={[0.38, -0.12, 0]}>
              <boxGeometry args={[0.21, 0.6, 0.08]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}
      </group>
    </Float>
  );
}

const Navbar = () => {
  const { userData } = useContext(UserContext);
  const isLoggedIn = Boolean(userData);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'My Network', path: '/network', icon: Users },
    { name: 'Jobs', path: '/jobs', icon: Briefcase },
    { name: 'Messaging', path: '/messaging', icon: MessageSquare },
    { name: 'Notifications', path: '/notifications', icon: Bell },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between h-14">
        
        {/* Left Section: Moving 3D LinkedIn Logo + Search Bar */}
        <div className="flex items-center space-x-2">
          <Link
            to="/"
            className="w-11 h-11 flex items-center justify-center shrink-0"
            aria-label="LinkedIn Home"
          >
            <Canvas camera={{ position: [0, 0, 3.3], fov: 45 }}>
              <ambientLight intensity={1} />
              <directionalLight position={[4, 4, 5]} intensity={1.5} />
              <MovingLogo3D />
            </Canvas>
          </Link>

          {isLoggedIn && (
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 text-gray-600 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search"
                className="bg-[#edf3f8] text-sm text-gray-800 placeholder-gray-600 pl-9 pr-4 py-1.5 rounded-[4px] w-64 focus:w-80 focus:outline-none focus:ring-1 focus:ring-gray-800 transition-all duration-200"
              />
            </div>
          )}
        </div>

        {/* Right Section: Navigation Links + ProfileDropdown OR Auth Buttons */}
        {isLoggedIn ? (
          <div className="flex items-center space-x-1 sm:space-x-6 h-full">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex flex-col items-center justify-center h-full px-2 border-b-2 transition-colors ${
                    isActive
                      ? 'border-black text-black'
                      : 'border-transparent text-gray-500 hover:text-black'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[12px] hidden md:block mt-0.5">
                    {item.name}
                  </span>
                </Link>
              );
            })}

            {/* Interactive "Me ▾" Dropdown connected to UserContext */}
            <ProfileDropdown />
          </div>
        ) : (
          /* LinkedIn-style Logged Out Buttons */
          <div className="flex items-center space-x-3">
            <Link
              to="/signup"
              className="text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-semibold px-4 py-2.5 rounded-full transition"
            >
              Join now
            </Link>
            <Link
              to="/login"
              className="border border-[#0a66c2] text-[#0a66c2] hover:bg-blue-50 font-semibold px-5 py-2 rounded-full transition"
            >
              Sign in
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;