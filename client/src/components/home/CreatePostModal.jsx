import React, { useState } from 'react';
import { X, Image, Newspaper, Hash, Upload } from 'lucide-react';

const CreatePostModal = ({ isOpen, initialMode = 'text', userData, onClose, onSubmit }) => {
  const [content, setContent] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [articleTitle, setArticleTitle] = useState('');
  const [mode, setMode] = useState(initialMode);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const fullName =
    `${userData?.firstName || ''} ${userData?.lastName || ''}`.trim() ||
    userData?.username;
  const initials =
    `${userData?.firstName?.[0] || ''}${userData?.lastName?.[0] || ''}`.toUpperCase() ||
    'U';

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be smaller than 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setMediaUrl(reader.result);
      setMode('image');
      setError('');
    };
    reader.readAsDataURL(file);
  };

  const handlePost = async (e) => {
    e.preventDefault();
    if (!content.trim() && !mediaUrl.trim()) {
      setError('Please write something or attach an image.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await onSubmit({
        content: content.trim(),
        mediaUrl: mediaUrl.trim(),
        mediaType: mode === 'article' ? 'article' : mediaUrl.trim() ? 'image' : 'none',
        articleTitle: mode === 'article' ? articleTitle.trim() : '',
      });
      setContent('');
      setMediaUrl('');
      setArticleTitle('');
      onClose();
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to publish post');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-xl shadow-2xl overflow-hidden animate-in fade-in duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#0a66c2] text-white flex items-center justify-center font-bold">
              {initials}
            </div>
            <div>
              <h3 className="text-base font-semibold text-gray-900">{fullName}</h3>
              <p className="text-xs text-gray-500">Post to Anyone</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-gray-500 hover:bg-gray-100 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handlePost}>
          <div className="p-5 space-y-3 max-h-[65vh] overflow-y-auto">
            {mode === 'article' && (
              <input
                type="text"
                value={articleTitle}
                onChange={(e) => setArticleTitle(e.target.value)}
                placeholder="Article headline..."
                className="w-full text-lg font-semibold text-gray-900 placeholder-gray-400 border-b border-gray-200 pb-2 focus:outline-none focus:border-[#0a66c2]"
              />
            )}

            <textarea
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What do you want to talk about?"
              autoFocus
              className="w-full resize-none text-sm sm:text-base text-gray-800 placeholder-gray-500 focus:outline-none"
            />

            {mode === 'image' && (
              <div className="space-y-2 rounded-lg border border-gray-200 p-3 bg-gray-50">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="url"
                    value={mediaUrl.startsWith('data:') ? '' : mediaUrl}
                    onChange={(e) => setMediaUrl(e.target.value)}
                    placeholder="Paste an image URL..."
                    className="flex-1 min-w-[180px] text-sm bg-white border border-gray-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-[#0a66c2]"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-100 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>

                {mediaUrl && (
                  <div className="relative mt-2">
                    <img
                      src={mediaUrl}
                      alt="Preview"
                      className="w-full max-h-64 object-cover rounded-md border border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={() => setMediaUrl('')}
                      className="absolute top-2 right-2 bg-black/70 text-white p-1 rounded-full hover:bg-black cursor-pointer"
                      aria-label="Remove image"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {error && (
              <p className="text-xs font-medium text-red-600 bg-red-50 px-3 py-2 rounded-md">
                {error}
              </p>
            )}
          </div>

          {/* Footer Toolbar */}
          <div className="flex items-center justify-between px-5 py-3 border-t border-gray-200">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMode((prev) => (prev === 'image' ? 'text' : 'image'))}
                className={`p-2 rounded-full transition-colors cursor-pointer ${
                  mode === 'image'
                    ? 'bg-blue-50 text-[#0a66c2]'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
                title="Add image"
              >
                <Image className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setMode((prev) => (prev === 'article' ? 'text' : 'article'))}
                className={`p-2 rounded-full transition-colors cursor-pointer ${
                  mode === 'article'
                    ? 'bg-orange-50 text-[#e06847]'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
                title="Write article"
              >
                <Newspaper className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setContent((prev) => `${prev}${prev && !prev.endsWith(' ') ? ' ' : ''}#`)}
                className="p-2 rounded-full text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                title="Add hashtag"
              >
                <Hash className="w-5 h-5" />
              </button>
            </div>

            <button
              type="submit"
              disabled={submitting || (!content.trim() && !mediaUrl.trim())}
              className="px-5 py-1.5 rounded-full text-sm font-semibold text-white bg-[#0a66c2] hover:bg-[#004182] disabled:bg-gray-200 disabled:text-gray-400 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              {submitting ? 'Posting...' : 'Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePostModal;
