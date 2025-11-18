import { NextRequest, NextResponse } from 'next/server';
import { User, HealthProfile } from '@/lib/db/models';
import { userUpdateSchema } from '@/lib/utils/validators';

// GET /api/users/[id]
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await User.findByPk(params.id, {
      include: [
        {
          model: HealthProfile,
          as: 'healthProfile',
        },
      ],
      attributes: { exclude: ['password'] },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: user,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error fetching user:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch user',
      },
      { status: 500 }
    );
  }
}

// PUT /api/users/[id]
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = userUpdateSchema.parse(body);

    const user = await User.findByPk(params.id);

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    // Update user
    await user.update(validatedData);

    // If weight or height was updated, update health profile BMI
    if (validatedData.weight || validatedData.height) {
      const healthProfile = await HealthProfile.findOne({
        where: { userId: params.id },
      });

      if (healthProfile) {
        const { calculateBMI, calculateTDEE } = await import('@/lib/utils/calculations');
        const newBMI = calculateBMI(user.weight, user.height);
        const newTDEE = calculateTDEE(
          user.weight,
          user.height,
          user.age,
          user.gender,
          healthProfile.activityLevel
        );

        await healthProfile.update({
          bmi: newBMI,
          dailyCalorieNeeds: newTDEE,
        });
      }
    }

    // Remove password from response
    const { password, ...userWithoutPassword } = user.toJSON();

    return NextResponse.json(
      {
        success: true,
        data: userWithoutPassword,
        message: 'User updated successfully',
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error updating user:', error);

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
        error: error.message || 'Failed to update user',
      },
      { status: 500 }
    );
  }
}

// DELETE /api/users/[id]
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await User.findByPk(params.id);

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    await user.destroy();

    return NextResponse.json(
      {
        success: true,
        message: 'User deleted successfully',
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error deleting user:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to delete user',
      },
      { status: 500 }
    );
  }
}
