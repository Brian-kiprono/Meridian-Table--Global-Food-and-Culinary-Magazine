import { describe, expect, it } from 'vitest';
import { RECIPES } from '../../src/data/recipes';
import { formatCulinaryQuantity, formatMinutesLabel, scaleIngredient } from '../../src/utils/recipeMath';

describe('recipeMath utilities', () => {
  it('scales linear metric ingredients proportionally', () => {
    const scaled = scaleIngredient(
      {
        id: '1',
        name: 'Bread flour',
        amount: 400,
        unit: 'g',
        scaleMode: 'linear',
      },
      4,
      6,
    );
    expect(scaled.displayAmount).toBe('600');
    expect(scaled.isScaled).toBe(true);
  });

  it('does not scale fixed-pan oils or aromatics', () => {
    const fixed = scaleIngredient(
      {
        id: '2',
        name: 'Olive oil',
        amount: 1,
        unit: 'tbsp',
        scaleMode: 'fixed',
      },
      4,
      8,
    );
    expect(fixed.displayAmount).toBe('1');
    expect(fixed.isScaled).toBe(false);
  });

  it('handles to-taste ingredients cleanly', () => {
    const taste = scaleIngredient(
      {
        id: '3',
        name: 'Flaky sea salt',
        amount: null,
        unit: '',
        scaleMode: 'to-taste',
      },
      4,
      8,
    );
    expect(taste.displayAmount).toBe('to taste');
    expect(taste.isScaled).toBe(false);
  });

  it('formats common kitchen fractions nicely', () => {
    expect(formatCulinaryQuantity(0.5, 'tsp')).toBe('1/2');
    expect(formatCulinaryQuantity(1.5, 'tbsp')).toBe('1 1/2');
  });

  it('formats durations across minutes and hours', () => {
    expect(formatMinutesLabel(42)).toBe('42 min');
    expect(formatMinutesLabel(60)).toBe('1 hr');
    expect(formatMinutesLabel(87)).toBe('1 hr 27 min');
  });

  it('verifies all curated recipes have consistent totalMinutes and nutrition disclaimer', () => {
    for (const recipe of RECIPES) {
      expect(recipe.totalMinutes).toBe(recipe.prepMinutes + recipe.cookMinutes);
      expect(recipe.nutrition.basis).toBe('estimated');
      expect(recipe.ingredients.length).toBeGreaterThanOrEqual(5);
      expect(recipe.steps.length).toBeGreaterThanOrEqual(3);
    }
  });
});
