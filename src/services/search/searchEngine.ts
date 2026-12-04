import type {
  ChefProfile,
  IngredientEntry,
  MagazineIssue,
  Recipe,
  RegionGuide,
  Story,
} from '../../types/editorial';

export type SearchResultKind = 'recipe' | 'story' | 'ingredient' | 'region' | 'chef' | 'issue';

export interface SearchHit {
  kind: SearchResultKind;
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  meta: string;
  href: string;
  score: number;
}

function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function scoreMatch(queryTokens: string[], fields: Array<{ text: string; weight: number }>): number {
  let totalScore = 0;

  for (const token of queryTokens) {
    let tokenMatched = false;
    for (const field of fields) {
      const norm = normalize(field.text);
      if (!norm) continue;

      if (norm === token) {
        totalScore += field.weight * 4;
        tokenMatched = true;
      } else if (norm.startsWith(token)) {
        totalScore += field.weight * 2.5;
        tokenMatched = true;
      } else if (norm.includes(token)) {
        totalScore += field.weight;
        tokenMatched = true;
      }
    }
    if (!tokenMatched) {
      return 0;
    }
  }

  return totalScore;
}

export interface SearchDataset {
  recipes: Recipe[];
  stories: Story[];
  ingredients: IngredientEntry[];
  regions: RegionGuide[];
  chefs: ChefProfile[];
  issues: MagazineIssue[];
}

export function searchPublication(rawQuery: string, data: SearchDataset): SearchHit[] {
  const normQuery = normalize(rawQuery);
  if (!normQuery) return [];

  const tokens = normQuery.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const hits: SearchHit[] = [];

  for (const recipe of data.recipes) {
    const score = scoreMatch(tokens, [
      { text: recipe.title, weight: 5 },
      { text: recipe.cuisine, weight: 3 },
      { text: recipe.subtitle, weight: 2 },
      { text: recipe.categories.join(' '), weight: 2 },
      { text: recipe.ingredients.map((i) => i.name).join(' '), weight: 1.5 },
    ]);
    if (score > 0) {
      hits.push({
        kind: 'recipe',
        id: recipe.id,
        slug: recipe.slug,
        title: recipe.title,
        subtitle: recipe.subtitle,
        meta: `${recipe.cuisine} · ${recipe.totalMinutes} min`,
        href: `/recipes/${recipe.slug}`,
        score,
      });
    }
  }

  for (const story of data.stories) {
    const score = scoreMatch(tokens, [
      { text: story.title, weight: 5 },
      { text: story.category, weight: 3 },
      { text: story.subtitle, weight: 2 },
      { text: story.deck, weight: 1.5 },
      { text: story.authorName, weight: 2 },
    ]);
    if (score > 0) {
      hits.push({
        kind: 'story',
        id: story.id,
        slug: story.slug,
        title: story.title,
        subtitle: story.subtitle,
        meta: `${story.category} · ${story.readingMinutes} min read`,
        href: `/stories/${story.slug}`,
        score,
      });
    }
  }

  for (const ingredient of data.ingredients) {
    const score = scoreMatch(tokens, [
      { text: ingredient.name, weight: 5 },
      { text: ingredient.botanicalName ?? '', weight: 3 },
      { text: ingredient.origin, weight: 2 },
      { text: ingredient.flavorProfile, weight: 2 },
      { text: ingredient.category, weight: 2 },
    ]);
    if (score > 0) {
      hits.push({
        kind: 'ingredient',
        id: ingredient.id,
        slug: ingredient.slug,
        title: ingredient.name,
        subtitle: ingredient.flavorProfile,
        meta: `${ingredient.category} · ${ingredient.origin}`,
        href: `/ingredients/${ingredient.slug}`,
        score,
      });
    }
  }

  for (const region of data.regions) {
    const score = scoreMatch(tokens, [
      { text: region.name, weight: 5 },
      { text: region.tagline, weight: 2.5 },
      { text: region.commonIngredients.join(' '), weight: 2 },
      { text: region.subCuisines.map((s) => `${s.name} ${s.area}`).join(' '), weight: 2 },
    ]);
    if (score > 0) {
      hits.push({
        kind: 'region',
        id: region.slug,
        slug: region.slug,
        title: region.name,
        subtitle: region.tagline,
        meta: `Global Atlas · ${region.subCuisines.length} sub-regions`,
        href: `/regions/${region.slug}`,
        score,
      });
    }
  }

  for (const chef of data.chefs) {
    const score = scoreMatch(tokens, [
      { text: chef.name, weight: 5 },
      { text: chef.country, weight: 3 },
      { text: chef.specialization, weight: 2.5 },
    ]);
    if (score > 0) {
      hits.push({
        kind: 'chef',
        id: chef.id,
        slug: chef.slug,
        title: chef.name,
        subtitle: chef.specialization,
        meta: `${chef.country} · Contributor Profile`,
        href: `/chefs`,
        score,
      });
    }
  }

  for (const issue of data.issues) {
    const score = scoreMatch(tokens, [
      { text: issue.title, weight: 4 },
      { text: issue.theme, weight: 3 },
      { text: issue.publicationDate, weight: 2 },
    ]);
    if (score > 0) {
      hits.push({
        kind: 'issue',
        id: issue.slug,
        slug: issue.slug,
        title: issue.title,
        subtitle: issue.theme,
        meta: `${issue.seasonLabel} · ${issue.publicationDate}`,
        href: `/issues`,
        score,
      });
    }
  }

  return hits.sort((a, b) => b.score - a.score);
}

export const SUGGESTED_SEARCH_TERMS = [
  'Sourdough',
  'Saffron',
  'Jollof',
  'Kyoto Dashi',
  'Chanterelle',
  'West Africa',
  'Cardamom',
  'Scallop',
];
