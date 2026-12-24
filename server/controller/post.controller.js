import Post from '../models/Post.model.js';

const AUTHOR_FIELDS = 'firstName lastName username headline coverImage location';

const extractTags = (text = '') => {
  const matches = text.match(/#[a-zA-Z0-9_]+/g);
  if (!matches) return [];
  return [...new Set(matches.map((tag) => tag.slice(1).toLowerCase()))];
};

export const createPost = async (req, res) => {
  try {
    const { content = '', mediaUrl = '', mediaType = 'none', articleTitle = '' } = req.body;
    const trimmedContent = content.trim();
    const trimmedMedia = mediaUrl.trim();

    if (!trimmedContent && !trimmedMedia) {
      return res.status(400).json({ message: 'Post must have text or media' });
    }

    const resolvedMediaType = trimmedMedia
      ? mediaType === 'article'
        ? 'article'
        : 'image'
      : mediaType === 'article' && articleTitle.trim()
        ? 'article'
        : 'none';

    const post = await Post.create({
      author: req.userId,
      content: trimmedContent,
      mediaUrl: trimmedMedia,
      mediaType: resolvedMediaType,
      articleTitle: articleTitle.trim(),
      tags: extractTags(trimmedContent),
    });

    const populatedPost = await Post.findById(post._id)
      .populate('author', AUTHOR_FIELDS)
      .populate('comments.author', AUTHOR_FIELDS);

    return res.status(201).json({
      message: 'Post created successfully',
      post: populatedPost,
    });
  } catch (error) {
    console.error('Error creating post:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const getFeedPosts = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 30);
    const sortMode = req.query.sort === 'top' ? 'top' : 'recent';
    const search = (req.query.search || '').trim();

    const filter = {};
    if (search) {
      filter.$or = [
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [search.toLowerCase().replace(/^#/, '')] } },
      ];
    }

    const total = await Post.countDocuments(filter);

    let posts;
    if (sortMode === 'top') {
      posts = await Post.aggregate([
        { $match: filter },
        {
          $addFields: {
            engagementScore: {
              $add: [
                { $size: { $ifNull: ['$likes', []] } },
                { $multiply: [{ $size: { $ifNull: ['$comments', []] } }, 2] },
                { $size: { $ifNull: ['$reposts', []] } },
              ],
            },
          },
        },
        { $sort: { engagementScore: -1, createdAt: -1 } },
        { $skip: (page - 1) * limit },
        { $limit: limit },
      ]);

      posts = await Post.populate(posts, [
        { path: 'author', select: AUTHOR_FIELDS },
        { path: 'comments.author', select: AUTHOR_FIELDS },
      ]);
    } else {
      posts = await Post.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .populate('author', AUTHOR_FIELDS)
        .populate('comments.author', AUTHOR_FIELDS);
    }

    return res.status(200).json({
      posts,
      page,
      total,
      hasMore: page * limit < total,
    });
  } catch (error) {
    console.error('Error fetching feed posts:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const toggleLikePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const userIdStr = req.userId.toString();
    const alreadyLiked = post.likes.some((id) => id.toString() === userIdStr);

    if (alreadyLiked) {
      post.likes = post.likes.filter((id) => id.toString() !== userIdStr);
    } else {
      post.likes.push(req.userId);
    }

    await post.save();
    return res.status(200).json({
      likes: post.likes,
      isLiked: !alreadyLiked,
    });
  } catch (error) {
    console.error('Error toggling like:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const toggleRepost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const userIdStr = req.userId.toString();
    const alreadyReposted = post.reposts.some((id) => id.toString() === userIdStr);

    if (alreadyReposted) {
      post.reposts = post.reposts.filter((id) => id.toString() !== userIdStr);
    } else {
      post.reposts.push(req.userId);
    }

    await post.save();
    return res.status(200).json({
      reposts: post.reposts,
      isReposted: !alreadyReposted,
    });
  } catch (error) {
    console.error('Error toggling repost:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const addComment = async (req, res) => {
  try {
    const text = (req.body.text || '').trim();
    if (!text) {
      return res.status(400).json({ message: 'Comment text is required' });
    }

    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    post.comments.push({
      author: req.userId,
      text,
    });

    await post.save();
    await post.populate('comments.author', AUTHOR_FIELDS);

    return res.status(201).json({
      message: 'Comment added',
      comments: post.comments,
    });
  } catch (error) {
    console.error('Error adding comment:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (post.author.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await post.deleteOne();
    return res.status(200).json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Error deleting post:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const getHomeNews = async (_req, res) => {
  const news = [
    {
      id: 'news-1',
      title: 'AI engineering roles surge across startups',
      timeAgo: '2h ago',
      readers: '14,820 readers',
    },
    {
      id: 'news-2',
      title: 'Full-stack TypeScript & React demand grows',
      timeAgo: '4h ago',
      readers: '9,510 readers',
    },
    {
      id: 'news-3',
      title: 'Remote-hybrid policies reshape tech hiring',
      timeAgo: '6h ago',
      readers: '18,230 readers',
    },
    {
      id: 'news-4',
      title: 'Cloud-native skills top 2026 recruiter searches',
      timeAgo: '9h ago',
      readers: '7,650 readers',
    },
    {
      id: 'news-5',
      title: 'Open-source portfolios stand out in interviews',
      timeAgo: '1d ago',
      readers: '11,300 readers',
    },
  ];
  return res.status(200).json({ news });
};
