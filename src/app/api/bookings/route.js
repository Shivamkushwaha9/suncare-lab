import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Booking from '@/lib/models/Booking';
import { ADMIN_PHONE } from '@/lib/data';

/**
 * GET /api/bookings
 * Admin-only: Fetch all bookings sorted by createdAt descending.
 * Requires ?adminPhone=1234567890 query param for authentication.
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const adminPhone = searchParams.get('adminPhone');
    const userPhone = searchParams.get('phone');

    await connectToDatabase();

    // If admin is requesting
    if (adminPhone && adminPhone === ADMIN_PHONE) {
      const bookings = await Booking.find({})
        .sort({ createdAt: -1 })
        .lean();

      return NextResponse.json(
        {
          success: true,
          count: bookings.length,
          bookings,
        },
        { status: 200 }
      );
    }

    // If a regular user is requesting their own bookings
    if (userPhone) {
      const phoneRegex = /^\d{10}$/;
      if (!phoneRegex.test(userPhone)) {
        return NextResponse.json(
          { success: false, message: 'Invalid phone number format.' },
          { status: 400 }
        );
      }

      const bookings = await Booking.find({ phone: userPhone })
        .sort({ createdAt: -1 })
        .lean();

      return NextResponse.json(
        {
          success: true,
          count: bookings.length,
          bookings,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Unauthorized. Admin or user phone required.' },
      { status: 403 }
    );
  } catch (error) {
    console.error('[bookings GET] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch bookings.' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/bookings
 * Create a new booking. Auto-generates bookingRef.
 * Accepts: { patientName, phone, isSeniorCitizen, tests, packages, subtotal, discount, total }
 */
export async function POST(request) {
  try {
    const body = await request.json();

    const {
      patientName,
      phone,
      isSeniorCitizen,
      isHomeCollection,
      address,
      tests,
      packages,
      subtotal,
      discount,
      total,
    } = body;

    // Validate required fields
    if (!patientName || !patientName.trim()) {
      return NextResponse.json(
        { success: false, message: 'Patient name is required.' },
        { status: 400 }
      );
    }

    if (!phone) {
      return NextResponse.json(
        { success: false, message: 'Phone number is required.' },
        { status: 400 }
      );
    }

    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid 10-digit phone number.' },
        { status: 400 }
      );
    }

    // Must have at least one test or package
    const hasTests = Array.isArray(tests) && tests.length > 0;
    const hasPackages = Array.isArray(packages) && packages.length > 0;
    if (!hasTests && !hasPackages) {
      return NextResponse.json(
        { success: false, message: 'At least one test or package must be selected.' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const booking = new Booking({
      patientName: patientName.trim(),
      phone,
      isSeniorCitizen: isSeniorCitizen || false,
      isHomeCollection: isHomeCollection !== undefined ? isHomeCollection : true,
      address: address ? address.trim() : '',
      tests: tests || [],
      packages: packages || [],
      subtotal: subtotal || 0,
      discount: discount || 0,
      total: total || 0,
    });

    const savedBooking = await booking.save();

    return NextResponse.json(
      {
        success: true,
        message: 'Booking confirmed successfully!',
        booking: savedBooking,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[bookings POST] Error:', error);

    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return NextResponse.json(
        { success: false, message: messages.join(', ') },
        { status: 400 }
      );
    }

    // Handle duplicate bookingRef (extremely rare)
    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, message: 'Booking reference collision. Please try again.' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Failed to create booking. Please try again.' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/bookings
 * Update booking status (admin-only).
 * Accepts: { bookingRef, status, adminPhone }
 */
export async function PUT(request) {
  try {
    const body = await request.json();
    const { bookingRef, status, adminPhone } = body;

    // Validate admin credentials
    if (!adminPhone || adminPhone !== ADMIN_PHONE) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized. Admin credentials required.' },
        { status: 403 }
      );
    }

    if (!bookingRef || !status) {
      return NextResponse.json(
        { success: false, message: 'bookingRef and status are required.' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const booking = await Booking.findOneAndUpdate(
      { bookingRef },
      { status },
      { new: true }
    );

    if (!booking) {
      return NextResponse.json(
        { success: false, message: 'Booking not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: `Booking status updated to ${status}!`,
        booking,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[bookings PUT] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update booking status.' },
      { status: 500 }
    );
  }
}
