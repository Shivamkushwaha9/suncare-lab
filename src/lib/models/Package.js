import mongoose from 'mongoose';

const PackageSchema = new mongoose.Schema({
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
  description: {
    type: String,
    required: true,
    trim: true,
  },
  price: {
    type: Number,
    required: true,
  },
  testsIncluded: {
    type: [String],
    default: [],
  },
  fastingRequired: {
    type: String,
    default: '12 Hours',
  },
  icon: {
    type: String,
    default: '🏥',
  },
  popular: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Package = mongoose.models.Package || mongoose.model('Package', PackageSchema);

export default Package;
