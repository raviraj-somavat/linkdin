import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Users, Calendar } from 'lucide-react';

const LeftSidebar = ({ userData, postCount = 0 }) => {
  if (!userData) return null;

  const fullName =
    `${userData.firstName || ''} ${userData.lastName || ''}`.trim() ||
    userData.username;
  const initials =
    `${userData.firstName?.[0] || ''}${userData.lastName?.[0] || ''}`.toUpperCase() ||
    'U';
  const avatarUrl = userData.profileImage || userData.avatar || '';
  const headline = userData.headline || `@${userData.username}`;

  return (
    <aside className="space-y-2">
      {/* Main Profile Card */}
      <div className="bg-white rounded-lg border border-gray-200/90 overflow-hidden shadow-xs">
        {/* Cover Banner */}
        <div className="h-14 bg-gradient-to-r from-[#0a66c2] via-[#378fe9] to-[#70b5f9] relative">
          {userData.coverImage && (
            <img
              src={userData.coverImage}
              alt="Cover"
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Avatar & Name */}
        <div className="px-4 pb-4 text-center relative">
          <Link
            to={`/profile/${userData.username}`}
            className="inline-block -mt-9 mb-2"
          >
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={fullName}
                className="w-[72px] h-[72px] rounded-full border-2 border-white object-cover shadow-xs mx-auto bg-white"
              />
            ) : (
              <div className="w-[72px] h-[72px] rounded-full border-2 border-white bg-[#0a66c2] text-white flex items-center justify-center text-xl font-bold shadow-xs mx-auto">
                {initials}
              </div>
            )}
          </Link>

          <Link
            to={`/profile/${userData.username}`}
            className="block text-base font-semibold text-gray-900 hover:underline truncate"
          >
            {fullName}
          </Link>
          <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{headline}</p>
          {userData.location && (
            <p className="text-[11px] text-gray-400 mt-1 truncate">
              {userData.location}
            </p>
          )}
        </div>

        <hr className="border-gray-200" />

        {/* Stats */}
        <div className="py-2.5 text-xs">
          <Link
            to="/network"
            className="flex items-center justify-between px-4 py-1.5 hover:bg-gray-100 transition-colors"
          >
            <span className="text-gray-500 font-medium">Connections</span>
            <span className="text-[#0a66c2] font-semibold">
              {userData.connections?.length || 0}
            </span>
          </Link>
          <div className="flex items-center justify-between px-4 py-1.5 hover:bg-gray-100 transition-colors">
            <span className="text-gray-500 font-medium">Feed posts</span>
            <span className="text-[#0a66c2] font-semibold">{postCount}</span>
          </div>
        </div>

        <hr className="border-gray-200" />

        {/* Saved items */}
        <Link
          to="/saved"
          className="flex items-center gap-2 px-4 py-3 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <Bookmark className="w-4 h-4 text-gray-500 fill-gray-500" />
          <span>Saved items</span>
        </Link>
      </div>

      {/* Discover Card */}
      <div className="bg-white rounded-lg border border-gray-200/90 overflow-hidden shadow-xs hidden lg:block">
        <div className="p-3 space-y-2.5 text-xs font-semibold text-[#0a66c2]">
          <Link to="/network" className="flex items-center gap-2 hover:underline">
            <Users className="w-4 h-4 text-gray-500" />
            <span>Groups</span>
          </Link>
          <Link to="/events" className="flex items-center gap-2 hover:underline">
            <Calendar className="w-4 h-4 text-gray-500" />
            <span>Events</span>
          </Link>
        </div>
        <hr className="border-gray-200" />
        <Link
          to="/network"
          className="block text-center py-2.5 text-xs font-semibold text-gray-600 hover:bg-gray-100 transition-colors"
        >
          Discover more
        </Link>
      </div>
    </aside>
  );
};

export default LeftSidebar;
