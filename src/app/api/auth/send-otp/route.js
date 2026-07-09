import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { phone } = body;

    // Validate phone number
    if (!phone) {
      return NextResponse.json(
        { success: false, message: 'Phone number is required' },
        { status: 400 }
      );
    }

    // Validate 10-digit phone number
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid 10-digit phone number' },
        { status: 400 }
      );
    }

    // =========================================================================
    // SIMULATED OTP — Replace this section with a real SMS API integration
    // =========================================================================
    //
    // To integrate a real SMS provider (e.g., Twilio, MSG91, Fast2SMS):
    //
    // 1. Generate a random OTP:
    //    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    //
    // 2. Store OTP with expiry (Redis, MongoDB, or in-memory store):
    //    await storeOTP(phone, otp, expiresInSeconds: 300);
    //
    // 3. Send SMS via provider:
    //    await smsProvider.send({
    //      to: `+91${phone}`,
    //      message: `Your Suncare Laboratory OTP is: ${otp}. Valid for 5 minutes.`,
    //    });
    //
    // For now, the OTP is always 1234 (validated in verify-otp route).
    // =========================================================================

    console.log(`[OTP] Simulated OTP 1234 sent to ${phone}`);

    return NextResponse.json(
      {
        success: true,
        message: 'OTP sent successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[send-otp] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to send OTP. Please try again.' },
      { status: 500 }
    );
  }
}
