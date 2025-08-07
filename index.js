// index.js
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/Connection.js';
import userRoutes from './routes/userRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import router from './routes/tableRoutes.js';
import { EventEmitter } from 'events';
// import { getFeedbackById } from './controllers/tableController.js';

dotenv.config();

// OPTIONAL: Increase max listeners warning limit safely (if needed)
EventEmitter.defaultMaxListeners = 20;

const app = express();

// Connect to DB only once
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/table', router);
// app.get('/feedback/:id', getFeedbackById);     


// Root route
app.get('/', (req, res) => {
  res.send('✅ Express backend is running without MongoDB!');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
