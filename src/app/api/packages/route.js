import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Package from '@/lib/models/Package';
import { packages as staticPackages } from '@/lib/data';

/**
 * GET /api/packages
 * Returns all packages from MongoDB. Seeds database if empty.
 */
export async function GET() {
  try {
    await connectToDatabase();
    let packages = await Package.find({}).sort({ createdAt: 1 }).lean();

    // Seed database if empty
    if (packages.length === 0) {
      console.log('[seeding] Seeding static packages into MongoDB...');
      await Package.insertMany(staticPackages);
      packages = await Package.find({}).sort({ createdAt: 1 }).lean();
    }

    return NextResponse.json({ success: true, count: packages.length, packages }, { status: 200 });
  } catch (error) {
    console.error('[packages GET] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch packages.' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/packages
 * Admin: Create a new health package dynamically.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { id, name, description, price, testsIncluded, fastingRequired, icon, popular, adminPhone } = body;

    // Admin authorization check
    if (adminPhone !== '1234567890') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized. Admin access required.' },
        { status: 403 }
      );
    }

    // Basic validation
    if (!id || !name || !description || !price) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields for creating a package.' },
        { status: 400 }
      );
    }

    await connectToDatabase();

    // Check if package ID already exists
    const existingPackage = await Package.findOne({ id: id.toLowerCase().trim() });
    if (existingPackage) {
      return NextResponse.json(
        { success: false, message: `Package with ID "${id}" already exists.` },
        { status: 409 }
      );
    }

    const pkg = new Package({
      id: id.toLowerCase().trim(),
      name: name.trim(),
      description: description.trim(),
      price: Number(price),
      testsIncluded: Array.isArray(testsIncluded) ? testsIncluded : testsIncluded.split(',').map(t => t.trim()).filter(Boolean),
      fastingRequired: fastingRequired || '12 Hours',
      icon: icon || '🏥',
      popular: !!popular,
    });

    const savedPackage = await pkg.save();

    return NextResponse.json(
      { success: true, message: 'Package created successfully!', package: savedPackage },
      { status: 201 }
    );
  } catch (error) {
    console.error('[packages POST] Error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create package. Server error.' },
      { status: 500 }
    );
  }
}
