import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';

/**
 * Format date to Indonesian format
 */
export function formatDate(date: Date | string, formatString: string = 'dd MMMM yyyy'): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatString, { locale: id });
}

/**
 * Format number to Indonesian currency (Rupiah)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format number with thousand separators
 */
export function formatNumber(num: number, decimals: number = 0): string {
  return new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
}

/**
 * Format nutrition value with unit
 */
export function formatNutrition(value: number, unit: string = 'g'): string {
  return `${formatNumber(value, 1)} ${unit}`;
}

/**
 * Format calories
 */
export function formatCalories(calories: number): string {
  return `${formatNumber(calories, 0)} kcal`;
}

/**
 * Format weight
 */
export function formatWeight(weight: number): string {
  return `${formatNumber(weight, 1)} kg`;
}

/**
 * Format height
 */
export function formatHeight(height: number): string {
  return `${formatNumber(height, 0)} cm`;
}

/**
 * Format BMI with category
 */
export function formatBMI(bmi: number): string {
  let category = '';
  if (bmi < 18.5) category = '(Kurus)';
  else if (bmi < 25) category = '(Normal)';
  else if (bmi < 30) category = '(Gemuk)';
  else category = '(Obesitas)';

  return `${formatNumber(bmi, 1)} ${category}`;
}

/**
 * Format activity level to Indonesian
 */
export function formatActivityLevel(level: string): string {
  const levels: Record<string, string> = {
    sedentary: 'Tidak Aktif',
    light: 'Ringan',
    moderate: 'Sedang',
    active: 'Aktif',
    very_active: 'Sangat Aktif',
  };
  return levels[level] || level;
}

/**
 * Format diet goal to Indonesian
 */
export function formatDietGoal(goal: string): string {
  const goals: Record<string, string> = {
    lose_weight: 'Menurunkan Berat Badan',
    gain_weight: 'Menaikkan Berat Badan',
    maintain_health: 'Menjaga Kesehatan',
    build_muscle: 'Membentuk Otot',
  };
  return goals[goal] || goal;
}

/**
 * Format meal type to Indonesian
 */
export function formatMealType(mealType: string): string {
  const types: Record<string, string> = {
    breakfast: 'Sarapan',
    lunch: 'Makan Siang',
    dinner: 'Makan Malam',
    snack: 'Camilan',
  };
  return types[mealType] || mealType;
}

/**
 * Format gender to Indonesian
 */
export function formatGender(gender: string): string {
  return gender === 'male' ? 'Laki-laki' : 'Perempuan';
}

/**
 * Format array to comma-separated string
 */
export function formatList(items: string[]): string {
  if (items.length === 0) return '-';
  if (items.length === 1) return items[0];
  if (items.length === 2) return items.join(' dan ');

  const lastItem = items[items.length - 1];
  const otherItems = items.slice(0, -1);
  return `${otherItems.join(', ')}, dan ${lastItem}`;
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number = 100): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
}

/**
 * Format percentage
 */
export function formatPercentage(value: number, decimals: number = 1): string {
  return `${formatNumber(value, decimals)}%`;
}

/**
 * Format time range
 */
export function formatTimeRange(start: Date | string, end: Date | string): string {
  const startDate = typeof start === 'string' ? parseISO(start) : start;
  const endDate = typeof end === 'string' ? parseISO(end) : end;

  return `${format(startDate, 'dd MMM', { locale: id })} - ${format(endDate, 'dd MMM yyyy', { locale: id })}`;
}

/**
 * Get initials from name
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
}
