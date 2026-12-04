import type { RecipeIngredient } from '../types/editorial';

const FRACTIONS: Array<{ value: number; glyph: string }> = [
  { value: 0.125, glyph: '1/8' },
  { value: 0.25, glyph: '1/4' },
  { value: 0.333, glyph: '1/3' },
  { value: 0.5, glyph: '1/2' },
  { value: 0.667, glyph: '2/3' },
  { value: 0.75, glyph: '3/4' },
];

/**
 * Formats culinary quantities cleanly without floating-point clutter.
 * Preserves whole integers and converts standard kitchen fractions cleanly.
 */
export function formatCulinaryQuantity(value: number, unit: string): string {
  if (!Number.isFinite(value) || value <= 0) {
    return '';
  }

  const metricUnits = new Set(['g', 'kg', 'ml', 'l', 'cm', 'mm']);
  if (metricUnits.has(unit.toLowerCase())) {
    if (value >= 10) {
      return String(Math.round(value));
    }
    const rounded = Math.round(value * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  }

  const whole = Math.floor(value + 0.001);
  const remainder = value - whole;

  if (remainder < 0.06) {
    return String(Math.max(whole, 1));
  }
  if (remainder > 0.94) {
    return String(whole + 1);
  }

  for (const frac of FRACTIONS) {
    if (Math.abs(remainder - frac.value) < 0.07) {
      return whole > 0 ? `${whole} ${frac.glyph}` : frac.glyph;
    }
  }

  const clean = Math.round(value * 10) / 10;
  return Number.isInteger(clean) ? String(clean) : clean.toFixed(1);
}

/**
 * Scales an ingredient conservatively based on its culinary scaleMode.
 * - linear: scales proportionally with targetServings / baseServings
 * - fixed: keeps original amount (e.g., sourdough starter batch, pan oil, yeast pinch)
 * - to-taste: returns null numeric amount
 */
export function scaleIngredient(
  ingredient: RecipeIngredient,
  baseServings: number,
  targetServings: number,
): { displayAmount: string; isScaled: boolean } {
  if (ingredient.amount === null || ingredient.scaleMode === 'to-taste') {
    return { displayAmount: 'to taste', isScaled: false };
  }

  if (ingredient.scaleMode === 'fixed' || baseServings <= 0) {
    return {
      displayAmount: formatCulinaryQuantity(ingredient.amount, ingredient.unit),
      isScaled: false,
    };
  }

  const ratio = targetServings / baseServings;
  const scaled = ingredient.amount * ratio;
  return {
    displayAmount: formatCulinaryQuantity(scaled, ingredient.unit),
    isScaled: Math.abs(ratio - 1) > 0.01,
  };
}

export function formatMinutesLabel(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const rem = minutes % 60;
  return rem === 0 ? `${hours} hr` : `${hours} hr ${rem} min`;
}
