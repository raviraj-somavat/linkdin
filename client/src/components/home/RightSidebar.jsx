import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, ChevronDown, ChevronUp, Plus, Check } from 'lucide-react';

const RightSidebar = ({
  news = [],
  suggestedUsers = [],
  connectedIds = [],
  onConnect,
}) => {
  const [showAllNews, setShowAllNews] = useState(false);

  const visibleNews = showAllNews ? news : news.slice(0, 4);

  return (
    <aside className="space-y-2">
      {/* LinkedIn News Card */}
      <div className="bg-white rounded-lg border border-gray-200/90 p-3.5 shadow-xs">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-sm font-semibold text-gray-900">LinkedIn News</h2>
          <Info className="w-4 h-4 text-gray-600" />
        </div>

        <p className="text-xs font-semibold text-gray-500 mb-2">Top stories</p>

        <ul className="space-y-2.5">
          {visibleNews.map((item) => (
            <li key={item.id} className="group cursor-pointer">
              <p className="text-xs font-semibold text-gray-800 group-hover:text-[#0a66c2] leading-snug">
                {item.title}
              </p>
              <p className="text-[11px] text-gray-500 mt-0.5">
                {item.timeAgo} • {item.readers}
              </p>
            </li>
          ))}
        </ul>

        {news.length > 4 && (
          <button
            type="button"
            onClick={() => setShowAllNews((prev) => !prev)}
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-gray-600 hover:bg-gray-100 px-2 py-1 rounded cursor-pointer"
          >
            <span>{showAllNews ? 'Show less' : 'Show more'}</span>
            {showAllNews ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        )}
      </div>

      {/* Add to your feed (Suggested Users) */}
      <div className="bg-white rounded-lg border border-gray-200/90 p-3.5 shadow-xs">
        <h2 className="text-sm font-semibold text-gray-900 mb-3">
          Add to your feed
        </h2>

        {suggestedUsers.length === 0 ? (
          <p className="text-xs text-gray-500">
            No new suggestions right now.
          </p>
        ) : (
          <div className="space-y-3.5">
            {suggestedUsers.map((person) => {
              const name =
                `${person.firstName || ''} ${person.lastName || ''}`.trim() ||
                person.username;
              const initials =
                `${person.firstName?.[0] || ''}${person.lastName?.[0] || ''}`.toUpperCase() ||
                'U';
              const isConnected = connectedIds.some(
                (id) => id.toString() === person._id.toString()
              );

              return (
                <div key={person._id} className="flex items-start gap-2.5">
                  <Link
                    to={`/profile/${person.username}`}
                    className="w-11 h-11 rounded-full bg-[#0a66c2] text-white flex items-center justify-center font-bold text-sm shrink-0"
                  >
                    {initials}
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/profile/${person.username}`}
                      className="text-xs font-semibold text-gray-900 hover:underline block truncate"
                    >
                      {name}
                    </Link>
                    <p className="text-[11px] text-gray-500 line-clamp-2">
                      {person.headline || `@${person.username}`}
                    </p>
                    <button
                      type="button"
                      onClick={() => onConnect(person._id)}
                      className={`mt-1.5 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        isConnected
                          ? 'border-gray-300 text-gray-600 bg-gray-50'
                          : 'border-gray-600 text-gray-700 hover:bg-gray-100 hover:border-gray-900'
                      }`}
                    >
                      {isConnected ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Connected</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Connect</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Compact Footer */}
      <footer className="px-3 py-2 text-[11px] text-gray-500 text-center space-y-1.5">
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1">
          <span className="hover:text-[#0a66c2] hover:underline cursor-pointer">
            About
          </span>
          <span className="hover:text-[#0a66c2] hover:underline cursor-pointer">
            Accessibility
          </span>
          <span className="hover:text-[#0a66c2] hover:underline cursor-pointer">
            Help Center
          </span>
          <span className="hover:text-[#0a66c2] hover:underline cursor-pointer">
            Privacy & Terms
          </span>
        </div>
        <p className="text-gray-600 font-medium">
          LinkedIn Clone © {new Date().getFullYear()}
        </p>
      </footer>
    </aside>
  );
};

export default RightSidebar;
