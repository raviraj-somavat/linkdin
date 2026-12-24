import React, { useContext, useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import { X, ChevronDown } from 'lucide-react';
import Navbar from '../components/Navbar';
import LeftSidebar from '../components/home/LeftSidebar';
import CreatePostCard from '../components/home/CreatePostCard';
import CreatePostModal from '../components/home/CreatePostModal';
import PostCard from '../components/home/PostCard';
import RightSidebar from '../components/home/RightSidebar';
import { UserContext } from '../context/UserContext';
import { AuthDataContext } from '../context/AuthContext';

const Home = () => {
  const { userData, setUserData } = useContext(UserContext);
  const { serverUrl } = useContext(AuthDataContext);

  const [posts, setPosts] = useState([]);
  const [totalPosts, setTotalPosts] = useState(0);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [sortBy, setSortBy] = useState('recent');
  const [searchFilter, setSearchFilter] = useState('');
  const [loadingFeed, setLoadingFeed] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const [news, setNews] = useState([]);
  const [suggestedUsers, setSuggestedUsers] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('text');

  const fetchFeed = useCallback(
    async (pageNum = 1, append = false) => {
      try {
        if (append) {
          setLoadingMore(true);
        } else {
          setLoadingFeed(true);
        }

        const params = new URLSearchParams({
          page: String(pageNum),
          limit: '10',
          sort: sortBy,
        });
        if (searchFilter) {
          params.set('search', searchFilter);
        }

        const { data } = await axios.get(
          `${serverUrl}/api/post/feed?${params.toString()}`,
          { withCredentials: true }
        );

        setPosts((prev) => (append ? [...prev, ...(data.posts || [])] : data.posts || []));
        setTotalPosts(data.total || 0);
        setHasMore(Boolean(data.hasMore));
        setPage(pageNum);
      } catch (error) {
        console.error('Error fetching feed:', error);
      } finally {
        setLoadingFeed(false);
        setLoadingMore(false);
      }
    },
    [serverUrl, sortBy, searchFilter]
  );

  const fetchSidebarData = useCallback(async () => {
    try {
      const [newsRes, usersRes] = await Promise.all([
        axios.get(`${serverUrl}/api/post/news`, { withCredentials: true }),
        axios.get(`${serverUrl}/api/user/suggested`, { withCredentials: true }),
      ]);
      setNews(newsRes.data.news || []);
      setSuggestedUsers(usersRes.data.users || []);
    } catch (error) {
      console.error('Error fetching sidebar data:', error);
    }
  }, [serverUrl]);

  useEffect(() => {
    fetchFeed(1, false);
  }, [fetchFeed]);

  useEffect(() => {
    fetchSidebarData();
  }, [fetchSidebarData]);

  const handleOpenModal = (mode = 'text') => {
    setModalMode(mode);
    setIsModalOpen(true);
  };

  const handleCreatePost = async (payload) => {
    const { data } = await axios.post(`${serverUrl}/api/post/create`, payload, {
      withCredentials: true,
    });
    if (data.post) {
      setPosts((prev) => [data.post, ...prev]);
      setTotalPosts((prev) => prev + 1);
    }
  };

  const handleLikePost = async (postId) => {
    try {
      const { data } = await axios.put(
        `${serverUrl}/api/post/${postId}/like`,
        {},
        { withCredentials: true }
      );
      setPosts((prev) =>
        prev.map((post) =>
          post._id === postId ? { ...post, likes: data.likes } : post
        )
      );
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleRepost = async (postId) => {
    try {
      const { data } = await axios.put(
        `${serverUrl}/api/post/${postId}/repost`,
        {},
        { withCredentials: true }
      );
      setPosts((prev) =>
        prev.map((post) =>
          post._id === postId ? { ...post, reposts: data.reposts } : post
        )
      );
    } catch (error) {
      console.error('Error reposting:', error);
    }
  };

  const handleAddComment = async (postId, text) => {
    const { data } = await axios.post(
      `${serverUrl}/api/post/${postId}/comment`,
      { text },
      { withCredentials: true }
    );
    setPosts((prev) =>
      prev.map((post) =>
        post._id === postId ? { ...post, comments: data.comments } : post
      )
    );
  };

  const handleDeletePost = async (postId) => {
    try {
      await axios.delete(`${serverUrl}/api/post/${postId}`, {
        withCredentials: true,
      });
      setPosts((prev) => prev.filter((post) => post._id !== postId));
      setTotalPosts((prev) => Math.max(prev - 1, 0));
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  };

  const handleConnect = async (targetUserId) => {
    if (!targetUserId) return;
    try {
      const { data } = await axios.put(
        `${serverUrl}/api/user/connect/${targetUserId}`,
        {},
        { withCredentials: true }
      );
      setUserData((prev) =>
        prev ? { ...prev, connections: data.connections } : prev
      );
    } catch (error) {
      console.error('Error toggling connection:', error);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f2ee]">
      <Navbar />

      <main className="max-w-6xl mx-auto px-3 sm:px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-[225px_1fr] lg:grid-cols-[225px_1fr_300px] gap-6 items-start">
          {/* Left Sidebar */}
          <LeftSidebar userData={userData} postCount={totalPosts} />

          {/* Center Feed */}
          <section className="space-y-3 min-w-0">
            <CreatePostCard userData={userData} onOpenModal={handleOpenModal} />

            {/* Sort & Active Filter Divider */}
            <div className="flex items-center gap-2 pt-1">
              <div className="flex-1 h-px bg-gray-300" />
              <div className="flex items-center gap-2 text-xs text-gray-500">
                {searchFilter && (
                  <button
                    type="button"
                    onClick={() => setSearchFilter('')}
                    className="inline-flex items-center gap-1 bg-blue-50 text-[#0a66c2] font-semibold px-2.5 py-0.5 rounded-full cursor-pointer hover:bg-blue-100"
                  >
                    <span>{searchFilter}</span>
                    <X className="w-3 h-3" />
                  </button>
                )}

                <span className="text-gray-500">Sort by:</span>
                <button
                  type="button"
                  onClick={() =>
                    setSortBy((prev) => (prev === 'recent' ? 'top' : 'recent'))
                  }
                  className="inline-flex items-center gap-0.5 font-semibold text-gray-800 hover:text-black cursor-pointer"
                >
                  <span>{sortBy === 'recent' ? 'Recent' : 'Top'}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Feed Posts */}
            {loadingFeed ? (
              <div className="space-y-3">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="bg-white rounded-lg border border-gray-200 p-4 animate-pulse space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gray-200" />
                      <div className="space-y-2 flex-1">
                        <div className="h-3.5 bg-gray-200 rounded w-1/3" />
                        <div className="h-3 bg-gray-200 rounded w-1/2" />
                      </div>
                    </div>
                    <div className="h-3 bg-gray-200 rounded w-full" />
                    <div className="h-3 bg-gray-200 rounded w-5/6" />
                  </div>
                ))}
              </div>
            ) : posts.length === 0 ? (
              <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                <p className="text-base font-semibold text-gray-800">
                  {searchFilter
                    ? `No posts matching "${searchFilter}"`
                    : 'Your feed is quiet'}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {searchFilter
                    ? 'Try clearing the filter or start a new conversation.'
                    : 'Share an update, photo, or article with your network.'}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    searchFilter ? setSearchFilter('') : handleOpenModal('text')
                  }
                  className="mt-4 px-5 py-2 rounded-full text-sm font-semibold text-white bg-[#0a66c2] hover:bg-[#004182] transition-colors cursor-pointer"
                >
                  {searchFilter ? 'Clear filter' : 'Start a post'}
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {posts.map((post) => (
                  <PostCard
                    key={post._id}
                    post={post}
                    currentUserId={userData?._id}
                    connectedIds={userData?.connections || []}
                    onLike={handleLikePost}
                    onRepost={handleRepost}
                    onComment={handleAddComment}
                    onDelete={handleDeletePost}
                    onConnect={handleConnect}
                    onTagClick={(tag) => setSearchFilter(tag)}
                  />
                ))}

                {hasMore && (
                  <button
                    type="button"
                    disabled={loadingMore}
                    onClick={() => fetchFeed(page + 1, true)}
                    className="w-full py-2.5 bg-white border border-gray-300 rounded-full text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {loadingMore ? 'Loading...' : 'Show more posts'}
                  </button>
                )}
              </div>
            )}
          </section>

          {/* Right Sidebar */}
          <div className="hidden lg:block">
            <RightSidebar
              news={news}
              suggestedUsers={suggestedUsers}
              connectedIds={userData?.connections || []}
              onConnect={handleConnect}
            />
          </div>
        </div>
      </main>

      {isModalOpen && (
        <CreatePostModal
          isOpen={isModalOpen}
          initialMode={modalMode}
          userData={userData}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleCreatePost}
        />
      )}
    </div>
  );
};

export default Home;
