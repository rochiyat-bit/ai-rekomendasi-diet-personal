import Anthropic from '@anthropic-ai/sdk';
import {
  UserAttributes,
  HealthProfileAttributes,
  MealType,
  AIRecommendationParams,
  AIRecommendationResponse,
} from '../types';

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

/**
 * Generate diet recommendation using Claude AI
 */
export async function generateDietRecommendation(
  params: AIRecommendationParams
): Promise<{ recommendation: AIRecommendationResponse; prompt: string; fullResponse: string }> {
  const { userProfile, healthProfile, mealType, avoidFoods = [], targetCalories } = params;

  // Calculate target calories for this meal
  const mealCalories = targetCalories || calculateMealCalories(healthProfile.dailyCalorieNeeds, mealType);

  // Construct the prompt
  const prompt = buildPrompt(userProfile, healthProfile, mealType, mealCalories, avoidFoods);

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    // Extract the text content from the response
    const responseText = message.content[0].type === 'text' ? message.content[0].text : '';

    // Parse the JSON response
    const recommendation = parseAIResponse(responseText);

    return {
      recommendation,
      prompt,
      fullResponse: responseText,
    };
  } catch (error) {
    console.error('Error calling Claude API:', error);
    throw new Error('Failed to generate diet recommendation. Please try again.');
  }
}

/**
 * Build prompt for Claude AI
 */
function buildPrompt(
  userProfile: UserAttributes,
  healthProfile: HealthProfileAttributes,
  mealType: MealType,
  targetCalories: number,
  avoidFoods: string[]
): string {
  const mealTypeIndo = {
    breakfast: 'sarapan',
    lunch: 'makan siang',
    dinner: 'makan malam',
    snack: 'camilan',
  };

  const dietGoalIndo = {
    lose_weight: 'menurunkan berat badan',
    gain_weight: 'menaikkan berat badan',
    maintain_health: 'menjaga kesehatan',
    build_muscle: 'membentuk otot',
  };

  const genderIndo = userProfile.gender === 'male' ? 'Laki-laki' : 'Perempuan';

  let prompt = `Saya ingin Anda berperan sebagai ahli gizi profesional Indonesia. Berikan rekomendasi menu ${mealTypeIndo[mealType]} yang sehat dan sesuai untuk profil berikut:

**Profil Pengguna:**
- Jenis Kelamin: ${genderIndo}
- Usia: ${userProfile.age} tahun
- Tinggi Badan: ${userProfile.height} cm
- Berat Badan: ${userProfile.weight} kg
- BMI: ${healthProfile.bmi.toFixed(1)}

**Kondisi Kesehatan:**`;

  if (healthProfile.medicalConditions.length > 0) {
    prompt += `\n- Kondisi Medis: ${healthProfile.medicalConditions.join(', ')}`;
  } else {
    prompt += `\n- Kondisi Medis: Tidak ada`;
  }

  if (healthProfile.allergies.length > 0) {
    prompt += `\n- Alergi: ${healthProfile.allergies.join(', ')}`;
  } else {
    prompt += `\n- Alergi: Tidak ada`;
  }

  if (healthProfile.dietPreferences.length > 0) {
    prompt += `\n- Preferensi Diet: ${healthProfile.dietPreferences.join(', ')}`;
  }

  prompt += `\n\n**Target:**
- Tujuan: ${dietGoalIndo[healthProfile.dietGoal]}
- Kebutuhan Kalori Harian: ${healthProfile.dailyCalorieNeeds} kkal
- Target Kalori ${mealTypeIndo[mealType]}: ${targetCalories} kkal`;

  if (avoidFoods.length > 0) {
    prompt += `\n- Hindari: ${avoidFoods.join(', ')}`;
  }

  prompt += `\n\n**Instruksi:**
1. Rekomendasikan menu makanan Indonesia yang sehat dan lezat
2. Pastikan total kalori mendekati ${targetCalories} kkal
3. Berikan informasi nutrisi yang akurat
4. Hindari makanan yang disebutkan di alergi dan kondisi medis
5. Sesuaikan dengan preferensi diet
6. Berikan instruksi memasak yang jelas
7. Sertakan alternatif menu jika memungkinkan

Format response Anda dalam JSON dengan struktur berikut (harus valid JSON):
\`\`\`json
{
  "menuName": "Nama Menu",
  "description": "Deskripsi singkat menu (1-2 kalimat)",
  "ingredients": [
    {
      "name": "Nama Bahan",
      "amount": "100",
      "unit": "gram"
    }
  ],
  "nutrition": {
    "calories": 500,
    "protein": 25.5,
    "carbs": 60.0,
    "fat": 15.0,
    "fiber": 5.0
  },
  "instructions": [
    "Langkah pertama...",
    "Langkah kedua..."
  ],
  "portionSize": "1 porsi",
  "alternatives": [
    "Alternatif 1",
    "Alternatif 2"
  ],
  "healthBenefits": [
    "Manfaat kesehatan 1",
    "Manfaat kesehatan 2"
  ],
  "warnings": [
    "Peringatan jika ada"
  ]
}
\`\`\`

Berikan hanya JSON response tanpa teks tambahan lainnya.`;

  return prompt;
}

/**
 * Calculate target calories for specific meal
 */
function calculateMealCalories(dailyCalories: number, mealType: MealType): number {
  const distribution = {
    breakfast: 0.25,  // 25%
    lunch: 0.35,      // 35%
    dinner: 0.30,     // 30%
    snack: 0.10,      // 10%
  };

  return Math.round(dailyCalories * distribution[mealType]);
}

/**
 * Parse AI response to structured format
 */
function parseAIResponse(responseText: string): AIRecommendationResponse {
  try {
    // Extract JSON from markdown code block if present
    let jsonText = responseText;
    const jsonMatch = responseText.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/);

    if (jsonMatch) {
      jsonText = jsonMatch[1];
    }

    // Remove any leading/trailing whitespace and newlines
    jsonText = jsonText.trim();

    // Parse JSON
    const parsed = JSON.parse(jsonText);

    // Validate and structure the response
    return {
      menuName: parsed.menuName || 'Menu Rekomendasi',
      description: parsed.description || '',
      ingredients: parsed.ingredients || [],
      nutrition: {
        calories: parsed.nutrition?.calories || 0,
        protein: parsed.nutrition?.protein || 0,
        carbs: parsed.nutrition?.carbs || 0,
        fat: parsed.nutrition?.fat || 0,
        fiber: parsed.nutrition?.fiber || 0,
      },
      instructions: parsed.instructions || [],
      portionSize: parsed.portionSize || '1 porsi',
      alternatives: parsed.alternatives || [],
      healthBenefits: parsed.healthBenefits || [],
      warnings: parsed.warnings || [],
    };
  } catch (error) {
    console.error('Error parsing AI response:', error);
    console.error('Response text:', responseText);

    // Return a default structure if parsing fails
    return {
      menuName: 'Error Parsing Response',
      description: 'Gagal memproses respons dari AI. Silakan coba lagi.',
      ingredients: [],
      nutrition: {
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
        fiber: 0,
      },
      instructions: [],
      portionSize: '1 porsi',
      alternatives: [],
      healthBenefits: [],
      warnings: ['Terjadi kesalahan dalam memproses rekomendasi'],
    };
  }
}

/**
 * Generate weekly meal plan
 */
export async function generateWeeklyMealPlan(
  userProfile: UserAttributes,
  healthProfile: HealthProfileAttributes
): Promise<any> {
  // This would generate a full week of meals
  // For now, we'll keep it simple and can expand later
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const mealTypes: MealType[] = [MealType.BREAKFAST, MealType.LUNCH, MealType.DINNER];

  const weekPlan: any = {};

  // Note: In production, you might want to batch these or use a different approach
  // to avoid too many API calls
  console.log('Generating weekly meal plan (this is a placeholder)');

  return weekPlan;
}
