import mongoose from 'mongoose';

const TestSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  parameters: {
    type: [String],
    default: [],
  },
  description: {
    type: String,
    required: true,
    trim: true,
  },
  marketPrice: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  isNewTest: {
    type: Boolean,
    default: false,
  },
  icon: {
    type: String,
    default: '🔬',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Test = mongoose.models.Test || mongoose.model('Test', TestSchema);

export default Test;
