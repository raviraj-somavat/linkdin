import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import postRoutes from './routes/post.routes.js';
dotenv.config();
connectDB();
const serverUrl = process.env.SERVER_URL || 'http://localhost:8000';
const app = express();
const PORT = process.env.PORT || 8000;
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
app.use(cors({
  origin: clientUrl,
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes); // Add this line to handle user routes
app.use('/api/post', postRoutes);
app.get('/', (req, res) => {
    res.send('Welcome to the server!');
});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});