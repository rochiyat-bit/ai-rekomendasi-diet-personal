import { NextRequest, NextResponse } from 'next/server';
import { HealthProfile, User } from '@/lib/db/models';
import { healthProfileUpdateSchema } from '@/lib/utils/validators';
import { calculateBMI, calculateTDEE } from '@/lib/utils/calculations';

// PUT /api/health-profiles/[id]
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = healthProfileUpdateSchema.parse(body);

    const healthProfile = await HealthProfile.findByPk(params.id);

    if (!healthProfile) {
      return NextResponse.json(
        { success: false, error: 'Health profile not found' },
        { status: 404 }
      );
    }

    // Get user data for recalculation
    const user = await User.findByPk(healthProfile.userId);

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    // Recalculate BMI and TDEE if activity level changed
    let updateData: any = { ...validatedData };

    if (validatedData.activityLevel) {
      const bmi = calculateBMI(user.weight, user.height);
      const dailyCalorieNeeds = calculateTDEE(
        user.weight,
        user.height,
        user.age,
        user.gender,
        validatedData.activityLevel
      );

      updateData = {
        ...updateData,
        bmi,
        dailyCalorieNeeds,
      };
    }

    // Update health profile
    await healthProfile.update(updateData);

    return NextResponse.json(
      {
        success: true,
        data: healthProfile,
        message: 'Health profile updated successfully',
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error updating health profile:', error);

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
        error: error.message || 'Failed to update health profile',
      },
      { status: 500 }
    );
  }
}

// DELETE /api/health-profiles/[id]
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const healthProfile = await HealthProfile.findByPk(params.id);

    if (!healthProfile) {
      return NextResponse.json(
        { success: false, error: 'Health profile not found' },
        { status: 404 }
      );
    }

    await healthProfile.destroy();

    return NextResponse.json(
      {
        success: true,
        message: 'Health profile deleted successfully',
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error deleting health profile:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to delete health profile',
      },
      { status: 500 }
    );
  }
}
