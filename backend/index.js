import express from 'express';
import mongoose from 'mongoose';
import orderRoutes from './routes/invoice.routes.js';
import shopRoutes from './routes/shop.routes.js';
import paymentRoutes from './routes/payment.routes.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

const PORT = process.env.PORT;
const DB = process.env.MONGO_URI;

//mongodb connection
mongoose.connect(DB)
  .then(() => {
    console.log('Connected to MongoDB!!');
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
  });

app.use(express.json());

// ...add your routes here...
app.use('/api/orders', orderRoutes);
app.use('/api/shops', shopRoutes);
app.use('/api/payments', paymentRoutes);

app.get('/', (req, res) => {
  res.send('API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});