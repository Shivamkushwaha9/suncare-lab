import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import User from '@/lib/models/User';

/**
 * GET /api/users
 * Fetch user details by phone number.
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const phone = searchParams.get('phone');

    if (!phone) {
      return NextResponse.json(
        { success: false, message: 'Phone number is required.' },
        { status: 400 }
      );
    }

    await connectToDatabase();
    let user = await User.findOne({ phone }).lean();

    if (!user) {
      return NextResponse.json(
        { success: false, message: 'User not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, user }, { status: 200 });
  } catch (error) {
    console.error('[users GET] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Server error fetching profile.' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/users
 * Upsert user profile (create or update name/dob).
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { phone, name, dob, address } = body;

    if (!phone) {
      return NextResponse.json(
        { success: false, message: 'Phone number is required.' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    // Find and update or create
    let user = await User.findOne({ phone });

    if (user) {
      if (name) user.name = name;
      if (dob !== undefined) user.dob = dob;
      if (address !== undefined) user.address = address;
      await user.save();
    } else {
      user = new User({
        name: name || 'Valued Patient',
        phone,
        dob: dob || '',
        address: address || '',
      });
      await user.save();
    }

    return NextResponse.json(
      { success: true, message: 'Profile updated successfully.', user },
      { status: 200 }
    );
  } catch (error) {
    console.error('[users POST] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Server error saving profile.' },
      { status: 500 }
    );
  }
}
