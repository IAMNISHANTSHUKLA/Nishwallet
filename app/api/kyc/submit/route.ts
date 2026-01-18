import { saveKYCData } from '@/lib/redis';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validation
    if (!body.email || !body.panNumber || !body.aadhaarNumber) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Mock user ID - in production would come from auth
    const userId = 'teen_001';

    // Save KYC data to Redis
    const kycData = await saveKYCData(userId, {
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
      panNumber: body.panNumber,
      aadhaarNumber: body.aadhaarNumber,
      dateOfBirth: body.dateOfBirth,
      address: body.address,
      city: body.city,
      state: body.state,
      zipCode: body.zipCode,
    });

    console.log('[v0] KYC data saved to Redis:', kycData);

    return NextResponse.json({
      success: true,
      message: 'KYC verification initiated. We will verify within 24 hours.',
      data: {
        status: kycData.status,
        createdAt: new Date(kycData.createdAt).toISOString(),
      },
    });
  } catch (error) {
    console.error('[v0] KYC submission error:', error);
    return NextResponse.json(
      { error: 'Failed to submit KYC' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Mock user ID - in production would come from auth
    const userId = 'teen_001';

    // In production, fetch from Redis
    // const kycData = await getKYCData(userId);

    return NextResponse.json({
      status: 'PENDING',
      message: 'KYC verification in progress',
    });
  } catch (error) {
    console.error('[v0] KYC fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch KYC status' },
      { status: 500 }
    );
  }
}
