import { NextRequest, NextResponse } from 'next/server';
import { getUserMealRecommendations } from '@/lib/services/recommendationService';
import { MealType } from '@/lib/types';

// GET /api/recommendations?userId=xxx&limit=20&offset=0&mealType=breakfast
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');
    const limit = parseInt(searchParams.get('limit') || '20');
    const offset = parseInt(searchParams.get('offset') || '0');
    const mealType = searchParams.get('mealType') as MealType | null;
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'userId is required' },
        { status: 400 }
      );
    }

    const options: any = {
      limit,
      offset,
    };

    if (mealType) {
      options.mealType = mealType;
    }

    if (startDate) {
      options.startDate = new Date(startDate);
    }

    if (endDate) {
      options.endDate = new Date(endDate);
    }

    const { recommendations, total } = await getUserMealRecommendations(
      userId,
      options
    );

    return NextResponse.json(
      {
        success: true,
        data: {
          recommendations,
          total,
          limit,
          offset,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error fetching recommendations:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch recommendations',
      },
      { status: 500 }
    );
  }
}
