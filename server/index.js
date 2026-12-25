import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import plantRoutes from './routes/plantRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

dotenv.config();

// Express server for the Paradise Nursery MERN application.
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'Paradise Nursery API' });
});
app.use('/api/plants', plantRoutes);
app.use('/api/orders', orderRoutes);

// Connect to MongoDB when a connection string is provided. The API still
// serves the seed catalogue without a database, so the shop keeps working.
if (process.env.MONGODB_URI) {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch((error) => console.error('MongoDB connection failed:', error.message));
} else {
  console.log('No MONGODB_URI set; serving seed plant catalogue');
}

app.listen(PORT, () => {
  console.log(`Paradise Nursery server running on http://localhost:${PORT}`);
});
