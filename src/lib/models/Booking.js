import mongoose from 'mongoose';

/**
 * Generates a unique booking reference in the format SL-YYYYMMDD-XXXX
 * where XXXX is a random 4-character alphanumeric string.
 */
function generateBookingRef() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const dateStr = `${year}${month}${day}`;

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let randomPart = '';
  for (let i = 0; i < 4; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return `SL-${dateStr}-${randomPart}`;
}

const TestItemSchema = new mongoose.Schema(
  {
    id: { type: String },
    name: { type: String },
    price: { type: Number },
  },
  { _id: false }
);

const PackageItemSchema = new mongoose.Schema(
  {
    id: { type: String },
    name: { type: String },
    price: { type: Number },
  },
  { _id: false }
);

const BookingSchema = new mongoose.Schema({
  patientName: {
    type: String,
    required: [true, 'Patient name is required'],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
  },
  address: {
    type: String,
    trim: true,
    default: '',
  },
  isSeniorCitizen: {
    type: Boolean,
    default: false,
  },
  isHomeCollection: {
    type: Boolean,
    default: true,
  },
  tests: {
    type: [TestItemSchema],
    default: [],
  },
  packages: {
    type: [PackageItemSchema],
    default: [],
  },
  subtotal: {
    type: Number,
    default: 0,
  },
  discount: {
    type: Number,
    default: 0,
  },
  total: {
    type: Number,
    default: 0,
  },
  bookingRef: {
    type: String,
    unique: true,
    default: generateBookingRef,
  },
  status: {
    type: String,
    default: 'confirmed',
    enum: ['confirmed', 'pending', 'completed', 'cancelled'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Ensure bookingRef is unique
BookingSchema.pre('save', async function () {
  if (this.isNew && !this.bookingRef) {
    this.bookingRef = generateBookingRef();
  }
});

// Prevent model recompilation in dev mode (Next.js hot reload)
const Booking = mongoose.models.Booking || mongoose.model('Booking', BookingSchema);

export default Booking;
