import express from 'express';
import isAuth from '../middleware/auth.middleware.js';
import {
  createPost,
  getFeedPosts,
  toggleLikePost,
  toggleRepost,
  addComment,
  deletePost,
  getHomeNews,
} from '../controller/post.controller.js';

const postRouter = express.Router();

postRouter.get('/feed', isAuth, getFeedPosts);
postRouter.get('/news', isAuth, getHomeNews);
postRouter.post('/create', isAuth, createPost);
postRouter.put('/:id/like', isAuth, toggleLikePost);
postRouter.put('/:id/repost', isAuth, toggleRepost);
postRouter.post('/:id/comment', isAuth, addComment);
postRouter.delete('/:id', isAuth, deletePost);

export default postRouter;
