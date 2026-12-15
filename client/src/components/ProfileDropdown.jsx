import React, { useState, useRef, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { UserContext } from '../context/UserContext';
import { AuthDataContext } from '../context/AuthContext';

const ProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const { userData, setUserData } = useContext(UserContext);
  const { serverUrl } = useContext(AuthDataContext);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!userData) return null;

  // Map MongoDB User schema fields
  const fullName = `${userData.firstName || ''} ${userData.lastName || ''}`.trim() || userData.username;
  const initials = `${userData.firstName?.[0] || ''}${userData.lastName?.[0] || ''}`.toUpperCase() || 'U';
  const avatarUrl = userData.profileImage || userData.avatar || ''; // Optional if you add profileImage later
  const headline = userData.headline || `@${userData.username}`;

  const handleSignOut = async () => {
    setIsOpen(false);
    try {
      // Optional: hit your backend logout route if you have one
      await axios.post(`${serverUrl}/api/auth/logout`, {}, { withCredentials: true });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUserData(null);
      navigate('/login');
    }
  };

  return (
    <div
      ref={dropdownRef}
      className="relative flex flex-col items-center justify-center pl-4 border-l border-gray-200 h-full"
    >
      {/* "Me ▾" Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex flex-col items-center justify-center cursor-pointer text-gray-500 hover:text-black focus:outline-none"
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={fullName}
            className="w-6 h-6 rounded-full object-cover"
          />
        ) : (
          <div className="w-6 h-6 rounded-full bg-[#0a66c2] text-white flex items-center justify-center text-[11px] font-semibold">
            {initials}
          </div>
        )}
        <span className="text-[12px] hidden md:flex items-center gap-0.5 mt-0.5">
          Me
          <span
            className={`inline-block transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          >
            ▾
          </span>
        </span>
      </button>

      {/* Dropdown Card */}
      {isOpen && (
        <div className="absolute right-0 top-14 w-72 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden text-left">
          {/* Optional Cover Banner from userSchema.coverImage */}
          {userData.coverImage && (
            <img
              src={userData.coverImage}
              alt="Cover"
              className="w-full h-14 object-cover"
            />
          )}

          {/* User Info Header */}
          <div className="p-3">
            <div className="flex items-center space-x-3">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={fullName}
                  className="w-14 h-14 rounded-full object-cover shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-[#0a66c2] text-white flex items-center justify-center text-lg font-bold shrink-0">
                  {initials}
                </div>
              )}
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-gray-900 truncate">
                  {fullName}
                </h3>
                <p className="text-xs text-gray-600 line-clamp-2">
                  {headline}
                </p>
                {userData.location && (
                  <p className="text-[11px] text-gray-400 truncate mt-0.5">
                    {userData.location}
                  </p>
                )}
              </div>
            </div>

            <Link
              to={`/profile/${userData.username}`}
              onClick={() => setIsOpen(false)}
              className="mt-3 block w-full text-center border border-[#0a66c2] text-[#0a66c2] hover:bg-blue-50 hover:ring-1 hover:ring-[#0a66c2] font-semibold text-sm py-1 rounded-full transition"
            >
              View Profile
            </Link>
          </div>

          <hr className="border-gray-200" />

          {/* Account Links */}
          <div className="py-2 px-3">
            <p className="text-sm font-semibold text-gray-900 mb-1">Account</p>
            <ul className="space-y-1.5 text-sm text-gray-600">
              <li>
                <Link
                  to="/settings"
                  onClick={() => setIsOpen(false)}
                  className="hover:underline block"
                >
                  Settings & Privacy
                </Link>
              </li>
              <li>
                <Link
                  to="/network"
                  onClick={() => setIsOpen(false)}
                  className="hover:underline block"
                >
                  Connections ({userData.connections?.length || 0})
                </Link>
              </li>
            </ul>
          </div>

          <hr className="border-gray-200" />

          {/* Sign Out */}
          <div className="p-2 px-3">
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full text-left text-sm text-gray-600 hover:underline py-1 cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;