import { NextRequest, NextResponse } from 'next/server';
import { getFoods, createFood } from '@/lib/services/nutritionService';
import { foodSchema } from '@/lib/utils/validators';
import { FoodCategory } from '@/lib/types';

// GET /api/foods?limit=50&offset=0&category=protein&search=ayam
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = parseInt(searchParams.get('offset') || '0');
    const category = searchParams.get('category') as FoodCategory | null;
    const search = searchParams.get('search');

    const options: any = {
      limit,
      offset,
    };

    if (category) {
      options.category = category;
    }

    if (search) {
      options.search = search;
    }

    const { foods, total } = await getFoods(options);

    return NextResponse.json(
      {
        success: true,
        data: {
          foods,
          total,
          limit,
          offset,
        },
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error fetching foods:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch foods',
      },
      { status: 500 }
    );
  }
}

// POST /api/foods
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = foodSchema.parse(body);

    // Create food
    const food = await createFood(validatedData);

    return NextResponse.json(
      {
        success: true,
        data: food,
        message: 'Food created successfully',
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating food:', error);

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
        error: error.message || 'Failed to create food',
      },
      { status: 500 }
    );
  }
}
