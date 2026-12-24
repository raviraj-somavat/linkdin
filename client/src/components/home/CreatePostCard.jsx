import React from 'react';
import { Image, Calendar, Newspaper } from 'lucide-react';

const CreatePostCard = ({ userData, onOpenModal }) => {
  const initials =
    `${userData?.firstName?.[0] || ''}${userData?.lastName?.[0] || ''}`.toUpperCase() ||
    'U';
  const avatarUrl = userData?.profileImage || userData?.avatar || '';

  return (
    <div className="bg-white rounded-lg border border-gray-200/90 p-3 sm:p-4 shadow-xs">
      <div className="flex items-center gap-3">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt="Profile"
            className="w-12 h-12 rounded-full object-cover shrink-0"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-[#0a66c2] text-white flex items-center justify-center font-bold text-base shrink-0">
            {initials}
          </div>
        )}

        <button
          type="button"
          onClick={() => onOpenModal('text')}
          className="flex-1 text-left px-4 py-3 rounded-full border border-gray-300 text-sm font-semibold text-gray-500 hover:bg-gray-100 transition-colors cursor-pointer"
        >
          Start a post
        </button>
      </div>

      <div className="flex items-center justify-around mt-2.5 pt-1">
        <button
          type="button"
          onClick={() => onOpenModal('image')}
          className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 text-xs sm:text-sm font-semibold text-gray-600 transition-colors cursor-pointer"
        >
          <Image className="w-5 h-5 text-[#378fe9]" />
          <span>Media</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('text')}
          className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 text-xs sm:text-sm font-semibold text-gray-600 transition-colors cursor-pointer"
        >
          <Calendar className="w-5 h-5 text-[#c37d16]" />
          <span>Event</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal('article')}
          className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 text-xs sm:text-sm font-semibold text-gray-600 transition-colors cursor-pointer"
        >
          <Newspaper className="w-5 h-5 text-[#e06847]" />
          <span>Write article</span>
        </button>
      </div>
    </div>
  );
};

export default CreatePostCard;
