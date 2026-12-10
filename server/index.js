import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.routes.js';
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
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/auth', authRoutes);
app.get('/', (req, res) => {
    res.send('Welcome to the server!');
});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});