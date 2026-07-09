import { NextResponse } from 'next/server';
import { ADMIN_PHONE } from '@/lib/data';

const SIMULATED_OTP = '1234';

export async function POST(request) {
  try {
    const body = await request.json();
    const { phone, otp } = body;

    // Validate required fields
    if (!phone || !otp) {
      return NextResponse.json(
        { verified: false, message: 'Phone number and OTP are required' },
        { status: 400 }
      );
    }

    // Validate 10-digit phone number
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
      return NextResponse.json(
        { verified: false, message: 'Please enter a valid 10-digit phone number' },
        { status: 400 }
      );
    }

    // =========================================================================
    // SIMULATED OTP VERIFICATION
    // When integrating a real SMS provider, replace the check below with:
    //   const storedOtp = await getStoredOTP(phone);
    //   if (!storedOtp || storedOtp !== otp) { ... invalid ... }
    //   await deleteStoredOTP(phone); // one-time use
    // =========================================================================

    // Verify OTP
    if (otp !== SIMULATED_OTP) {
      return NextResponse.json(
        { verified: false, message: 'Invalid OTP' },
        { status: 401 }
      );
    }

    // Check if user is admin
    const isAdmin = phone === ADMIN_PHONE;

    // Connect to database and upsert user profile
    let name = body.name || '';
    let user = null;
    
    try {
      const connectToDatabase = (await import('@/lib/mongodb')).default;
      const User = (await import('@/lib/models/User')).default;
      
      await connectToDatabase();
      user = await User.findOne({ phone });
      
      if (!user) {
        user = new User({
          name: name.trim() || (isAdmin ? 'Admin' : 'Valued Patient'),
          phone,
          dob: '',
        });
        await user.save();
      } else if (name.trim()) {
        // Update name if a new one is provided during booking
        user.name = name.trim();
        await user.save();
      }
    } catch (dbErr) {
      console.error('[verify-otp] Database user upsert error:', dbErr);
      // Fail silently for DB upsert so auth works even if database has issues temporarily
    }

    return NextResponse.json(
      {
        verified: true,
        isAdmin,
        name: user ? user.name : (isAdmin ? 'Admin' : 'Valued Patient'),
        dob: user ? user.dob : '',
        message: isAdmin
          ? 'Admin verified successfully'
          : 'OTP verified successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[verify-otp] Error:', error);
    return NextResponse.json(
      { verified: false, message: 'Verification failed. Please try again.' },
      { status: 500 }
    );
  }
}
