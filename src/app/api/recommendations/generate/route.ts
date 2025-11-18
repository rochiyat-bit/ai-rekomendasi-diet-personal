import { NextRequest, NextResponse } from 'next/server';
import { createMealRecommendation } from '@/lib/services/recommendationService';
import { mealRecommendationRequestSchema } from '@/lib/utils/validators';

// POST /api/recommendations/generate
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = mealRecommendationRequestSchema.parse(body);

    // Generate recommendation
    const recommendation = await createMealRecommendation(
      validatedData.userId,
      validatedData.mealType,
      validatedData.date ? new Date(validatedData.date) : undefined
    );

    return NextResponse.json(
      {
        success: true,
        data: recommendation,
        message: 'Meal recommendation generated successfully',
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error generating recommendation:', error);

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
        error: error.message || 'Failed to generate recommendation',
      },
      { status: 500 }
    );
  }
}
