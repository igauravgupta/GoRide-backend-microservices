import express from 'express';
import router from './src/routes/caption_service.routes.js';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
dotenv.config({ path: './.env' });
import connectDB from './db.js';

await connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use('/', router);
app.get('/caption_test', (req, res) => {
    res.send('Hello from Caption Service!');
});

export default app;