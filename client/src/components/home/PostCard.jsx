import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';
import {
  ThumbsUp,
  MessageSquare,
  Repeat2,
  Send,
  Trash2,
  UserPlus,
  Check,
  Globe,
  Newspaper,
} from 'lucide-react';

const PostCard = ({
  post,
  currentUserId,
  connectedIds = [],
  onLike,
  onRepost,
  onComment,
  onDelete,
  onConnect,
  onTagClick,
}) => {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const author = post.author || {};
  const authorName =
    `${author.firstName || ''} ${author.lastName || ''}`.trim() ||
    author.username ||
    'LinkedIn Member';
  const authorInitials =
    `${author.firstName?.[0] || ''}${author.lastName?.[0] || ''}`.toUpperCase() ||
    'U';
  const authorHeadline = author.headline || `@${author.username || 'member'}`;

  const isOwnPost =
    author._id && currentUserId && author._id.toString() === currentUserId.toString();
  const isConnected =
    author._id && connectedIds.some((id) => id.toString() === author._id.toString());

  const isLiked = post.likes?.some(
    (id) => id.toString() === currentUserId?.toString()
  );
  const isReposted = post.reposts?.some(
    (id) => id.toString() === currentUserId?.toString()
  );

  const content = post.content || '';
  const isLong = content.length > 260;
  const displayedContent =
    isLong && !expanded ? `${content.slice(0, 260)}...` : content;

  const renderContentWithTags = (text) => {
    const parts = text.split(/(#[a-zA-Z0-9_]+)/g);
    return parts.map((part, idx) =>
      part.startsWith('#') ? (
        <button
          key={idx}
          type="button"
          onClick={() => onTagClick?.(part)}
          className="text-[#0a66c2] font-semibold hover:underline cursor-pointer"
        >
          {part}
        </button>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      )
    );
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim() || submittingComment) return;
    setSubmittingComment(true);
    try {
      await onComment(post._id, commentText.trim());
      setCommentText('');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleShare = () => {
    const url = `${window.location.origin}/?post=${post._id}`;
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <article className="bg-white rounded-lg border border-gray-200/90 shadow-xs overflow-hidden">
      {/* Author Header */}
      <div className="p-4 pb-2 flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <Link to={`/profile/${author.username || ''}`} className="shrink-0">
            <div className="w-12 h-12 rounded-full bg-[#0a66c2] text-white flex items-center justify-center font-bold text-base">
              {authorInitials}
            </div>
          </Link>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <Link
                to={`/profile/${author.username || ''}`}
                className="text-sm font-semibold text-gray-900 hover:text-[#0a66c2] hover:underline truncate"
              >
                {authorName}
              </Link>
              {!isOwnPost && isConnected && (
                <span className="text-[11px] text-gray-500 font-medium">• 1st</span>
              )}
            </div>
            <p className="text-xs text-gray-500 truncate">{authorHeadline}</p>
            <div className="flex items-center gap-1 text-[11px] text-gray-400 mt-0.5">
              <span>{moment(post.createdAt).fromNow()}</span>
              <span>•</span>
              <Globe className="w-3 h-3" />
            </div>
          </div>
        </div>

        {/* Connect or Delete */}
        <div className="shrink-0">
          {isOwnPost ? (
            <button
              type="button"
              onClick={() => onDelete(post._id)}
              className="p-1.5 rounded-full text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              title="Delete post"
              aria-label="Delete post"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onConnect(author._id)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                isConnected
                  ? 'text-gray-600 hover:bg-gray-100'
                  : 'text-[#0a66c2] hover:bg-blue-50'
              }`}
            >
              {isConnected ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Connected</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Connect</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Article Title if article post */}
      {post.mediaType === 'article' && post.articleTitle && (
        <div className="mx-4 mt-1 mb-2 p-3 rounded-lg bg-[#f8fafc] border border-gray-200 flex items-center gap-2.5">
          <Newspaper className="w-5 h-5 text-[#e06847] shrink-0" />
          <h4 className="text-sm font-semibold text-gray-900">{post.articleTitle}</h4>
        </div>
      )}

      {/* Post Body */}
      {content && (
        <div className="px-4 py-1.5 text-sm text-gray-800 whitespace-pre-line leading-relaxed">
          {renderContentWithTags(displayedContent)}
          {isLong && !expanded && (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="ml-1 text-gray-500 font-semibold hover:text-[#0a66c2] cursor-pointer"
            >
              see more
            </button>
          )}
        </div>
      )}

      {/* Media Image */}
      {post.mediaUrl && (
        <div className="mt-2 bg-gray-100 border-y border-gray-100">
          <img
            src={post.mediaUrl}
            alt="Post attachment"
            className="w-full max-h-[480px] object-cover"
            loading="lazy"
          />
        </div>
      )}

      {/* Engagement Summary */}
      {(post.likes?.length > 0 ||
        post.comments?.length > 0 ||
        post.reposts?.length > 0) && (
        <div className="px-4 py-2 flex items-center justify-between text-xs text-gray-500 border-b border-gray-100">
          <div className="flex items-center gap-1.5">
            {post.likes?.length > 0 && (
              <span className="inline-flex items-center gap-1">
                <span className="w-4 h-4 rounded-full bg-[#0a66c2] text-white inline-flex items-center justify-center">
                  <ThumbsUp className="w-2.5 h-2.5 fill-white" />
                </span>
                <span>{post.likes.length}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {post.comments?.length > 0 && (
              <button
                type="button"
                onClick={() => setShowComments((prev) => !prev)}
                className="hover:text-[#0a66c2] hover:underline cursor-pointer"
              >
                {post.comments.length}{' '}
                {post.comments.length === 1 ? 'comment' : 'comments'}
              </button>
            )}
            {post.reposts?.length > 0 && (
              <span>
                {post.reposts.length}{' '}
                {post.reposts.length === 1 ? 'repost' : 'reposts'}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="px-2 py-1 flex items-center justify-around">
        <button
          type="button"
          onClick={() => onLike(post._id)}
          className={`flex items-center justify-center gap-1.5 flex-1 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            isLiked
              ? 'text-[#0a66c2] bg-blue-50/70 hover:bg-blue-50'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <ThumbsUp className={`w-4 h-4 ${isLiked ? 'fill-[#0a66c2]' : ''}`} />
          <span>Like</span>
        </button>

        <button
          type="button"
          onClick={() => setShowComments((prev) => !prev)}
          className="flex items-center justify-center gap-1.5 flex-1 py-2.5 rounded-md text-xs sm:text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Comment</span>
        </button>

        <button
          type="button"
          onClick={() => onRepost(post._id)}
          className={`flex items-center justify-center gap-1.5 flex-1 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            isReposted
              ? 'text-[#057642] bg-emerald-50/70 hover:bg-emerald-50'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Repeat2 className="w-4 h-4" />
          <span>Repost</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="flex items-center justify-center gap-1.5 flex-1 py-2.5 rounded-md text-xs sm:text-sm font-semibold text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>{copied ? 'Copied!' : 'Send'}</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="px-4 pb-4 pt-2 border-t border-gray-100 bg-gray-50/50 space-y-3">
          <form onSubmit={handleCommentSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 text-sm bg-white border border-gray-300 rounded-full px-4 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#0a66c2]"
            />
            <button
              type="submit"
              disabled={!commentText.trim() || submittingComment}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-white bg-[#0a66c2] hover:bg-[#004182] disabled:bg-gray-200 disabled:text-gray-400 cursor-pointer disabled:cursor-not-allowed"
            >
              Post
            </button>
          </form>

          {post.comments?.length > 0 && (
            <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
              {post.comments.map((comment) => {
                const cAuthor = comment.author || {};
                const cName =
                  `${cAuthor.firstName || ''} ${cAuthor.lastName || ''}`.trim() ||
                  cAuthor.username ||
                  'Member';
                const cInitials =
                  `${cAuthor.firstName?.[0] || ''}${cAuthor.lastName?.[0] || ''}`.toUpperCase() ||
                  'U';
                return (
                  <div key={comment._id} className="flex items-start gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-700 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {cInitials}
                    </div>
                    <div className="flex-1 bg-[#f2f2f2] rounded-lg px-3 py-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-gray-900">
                          {cName}
                        </span>
                        <span className="text-[10px] text-gray-400">
                          {moment(comment.createdAt).fromNow()}
                        </span>
                      </div>
                      {cAuthor.headline && (
                        <p className="text-[11px] text-gray-500 truncate">
                          {cAuthor.headline}
                        </p>
                      )}
                      <p className="text-xs text-gray-800 mt-1">{comment.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </article>
  );
};

export default PostCard;
