import mongoose from 'mongoose';

// MongoDB model for a plant in the Paradise Nursery catalogue.
const plantSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    description: { type: String, default: '' },
  },
  { timestamps: true }
);

const Plant = mongoose.model('Plant', plantSchema);

export default Plant;
