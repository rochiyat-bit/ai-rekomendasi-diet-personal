import { NextRequest, NextResponse } from 'next/server';
import { HealthProfile, User } from '@/lib/db/models';
import { healthProfileSchema } from '@/lib/utils/validators';
import { calculateBMI, calculateTDEE } from '@/lib/utils/calculations';

// GET /api/health-profiles?userId=xxx
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'userId is required' },
        { status: 400 }
      );
    }

    const healthProfile = await HealthProfile.findOne({
      where: { userId },
      include: [
        {
          model: User,
          as: 'user',
          attributes: { exclude: ['password'] },
        },
      ],
    });

    if (!healthProfile) {
      return NextResponse.json(
        { success: false, error: 'Health profile not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: healthProfile,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error fetching health profile:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch health profile',
      },
      { status: 500 }
    );
  }
}

// POST /api/health-profiles
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = healthProfileSchema.parse(body);

    // Get user data
    const user = await User.findByPk(validatedData.userId);

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    // Check if health profile already exists
    const existingProfile = await HealthProfile.findOne({
      where: { userId: validatedData.userId },
    });

    if (existingProfile) {
      return NextResponse.json(
        { success: false, error: 'Health profile already exists for this user' },
        { status: 400 }
      );
    }

    // Calculate BMI and TDEE
    const bmi = calculateBMI(user.weight, user.height);
    const dailyCalorieNeeds = calculateTDEE(
      user.weight,
      user.height,
      user.age,
      user.gender,
      validatedData.activityLevel
    );

    // Create health profile
    const healthProfile = await HealthProfile.create({
      ...validatedData,
      bmi,
      dailyCalorieNeeds,
    });

    return NextResponse.json(
      {
        success: true,
        data: healthProfile,
        message: 'Health profile created successfully',
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating health profile:', error);

    if (error.name === 'ZodError') {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation error',
          details: error.errors,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to create health profile',
      },
      { status: 500 }
    );
  }
}
