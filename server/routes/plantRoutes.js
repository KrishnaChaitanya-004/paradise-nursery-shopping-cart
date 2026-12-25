import express from 'express';
import mongoose from 'mongoose';
import Plant from '../models/Plant.js';
import seedPlants from '../data/plants.js';

const router = express.Router();

// GET /api/plants — return the plant catalogue.
// Uses MongoDB when connected (seeding it on first use); otherwise it
// returns the built-in seed catalogue so the shop still works.
router.get('/', async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      let plants = await Plant.find().sort({ id: 1 }).lean();
      if (plants.length === 0) {
        await Plant.insertMany(seedPlants);
        plants = await Plant.find().sort({ id: 1 }).lean();
      }
      return res.json(plants);
    }
    return res.json(seedPlants);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch plants', error: error.message });
  }
});

// GET /api/plants/:id — return a single plant.
router.get('/:id', async (req, res) => {
  const plant = seedPlants.find((p) => p.id === Number(req.params.id));
  if (!plant) return res.status(404).json({ message: 'Plant not found' });
  return res.json(plant);
});

export default router;
