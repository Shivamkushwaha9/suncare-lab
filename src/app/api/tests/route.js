import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Test from '@/lib/models/Test';
import { tests as staticTests } from '@/lib/data';

/**
 * GET /api/tests
 * Returns all tests from MongoDB. Seeds database if empty.
 */
export async function GET() {
  try {
    await connectToDatabase();
    let tests = await Test.find({}).sort({ createdAt: 1 }).lean();

    // Seed database if empty
    if (tests.length === 0) {
      console.log('[seeding] Seeding static tests into MongoDB...');
      const mappedTests = staticTests.map(t => ({
        ...t,
        isNewTest: t.isNew
      }));
      await Test.insertMany(mappedTests);
      tests = await Test.find({}).sort({ createdAt: 1 }).lean();
    }

    return NextResponse.json({ success: true, count: tests.length, tests }, { status: 200 });
  } catch (error) {
    console.error('[tests GET] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch tests.' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/tests
 * Admin: Create a new test dynamically.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { id, name, category, parameters, description, marketPrice, price, isNew, icon, adminPhone } = body;

    // Admin authorization check
    if (adminPhone !== '1234567890') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized. Admin access required.' },
        { status: 403 }
      );
    }

    // Basic validation
    if (!id || !name || !category || !description || !marketPrice || !price) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields for creating a test.' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    // Check if test ID already exists
    const existingTest = await Test.findOne({ id: id.toLowerCase().trim() });
    if (existingTest) {
      return NextResponse.json(
        { success: false, message: `Test with ID "${id}" already exists.` },
        { status: 409 }
      );
    }

    const test = new Test({
      id: id.toLowerCase().trim(),
      name: name.trim(),
      category: category.trim(),
      parameters: Array.isArray(parameters) ? parameters : parameters.split(',').map(p => p.trim()).filter(Boolean),
      description: description.trim(),
      marketPrice: Number(marketPrice),
      price: Number(price),
      isNewTest: !!isNew,
      icon: icon || '🔬',
    });

    const savedTest = await test.save();

    return NextResponse.json(
      { success: true, message: 'Test created successfully!', test: savedTest },
      { status: 201 }
    );
  } catch (error) {
    console.error('[tests POST] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create test. Server error.' },
      { status: 500 }
    );
  }
}
