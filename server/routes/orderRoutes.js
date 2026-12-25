import express from 'express';
import mongoose from 'mongoose';
import Order from '../models/Order.js';

const router = express.Router();

// POST /api/orders — save an order from the shopping cart.
router.post('/', async (req, res) => {
  const { items } = req.body || {};
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }
  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  try {
    if (mongoose.connection.readyState === 1) {
      const order = await Order.create({ items, totalAmount });
      return res.status(201).json(order);
    }
    return res.status(201).json({ items, totalAmount, status: 'pending (no database connected)' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to place order', error: error.message });
  }
});

export default router;
