import type { Recipe, Story } from '../types/editorial';
import { MEDIA_ASSETS } from './mediaAssets';

export interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  imageSrc?: string;
  structuredData?: Record<string, unknown>;
}

function upsertMeta(attr: 'name' | 'property', key: string, value: string) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function upsertCanonical(url: string) {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function upsertJsonLd(data?: Record<string, unknown>) {
  if (typeof document === 'undefined') return;
  const id = 'meridian-structured-data';
  const existing = document.getElementById(id);
  if (!data) {
    existing?.remove();
    return;
  }
  const script = existing ?? document.createElement('script');
  script.id = id;
  script.setAttribute('type', 'application/ld+json');
  script.textContent = JSON.stringify(data);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function applyPageSeo(meta: PageMetaInput) {
  if (typeof document === 'undefined') return;
  const origin = window.location.origin;
  const fullUrl = `${origin}${meta.path}`;

  document.title = meta.title;
  upsertMeta('name', 'description', meta.description);
  upsertMeta('property', 'og:type', meta.ogType ?? 'website');
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', fullUrl);
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);

  if (meta.imageSrc) {
    const absoluteImg = meta.imageSrc.startsWith('http') ? meta.imageSrc : `${origin}${meta.imageSrc}`;
    upsertMeta('property', 'og:image', absoluteImg);
    upsertMeta('name', 'twitter:image', absoluteImg);
  }

  upsertCanonical(fullUrl);
  upsertJsonLd(meta.structuredData);
}

export function buildRecipeJsonLd(recipe: Recipe): Record<string, unknown> {
  const media = MEDIA_ASSETS[recipe.mediaId];
  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    description: recipe.intro,
    author: {
      '@type': 'Person',
      name: recipe.authorName,
    },
    datePublished: recipe.publishedAt,
    prepTime: `PT${recipe.prepMinutes}M`,
    cookTime: `PT${recipe.cookMinutes}M`,
    totalTime: `PT${recipe.totalMinutes}M`,
    recipeYield: `${recipe.defaultServings} ${recipe.servingsUnit}`,
    recipeCategory: recipe.categories[0] ?? 'Main Course',
    recipeCuisine: recipe.cuisine,
    image: media ? media.fallbackSrc : undefined,
    recipeIngredient: recipe.ingredients.map((ing) =>
      [ing.amount ?? '', ing.unit, ing.name].filter(Boolean).join(' ').trim(),
    ),
    recipeInstructions: recipe.steps.map((step) => ({
      '@type': 'HowToStep',
      name: step.title,
      text: step.instruction,
    })),
  };
}

export function buildStoryJsonLd(story: Story): Record<string, unknown> {
  const media = MEDIA_ASSETS[story.mediaId];
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: story.title,
    description: story.deck,
    articleSection: story.category,
    author: {
      '@type': 'Person',
      name: story.authorName,
    },
    datePublished: story.publishedAt,
    image: media ? media.fallbackSrc : undefined,
    publisher: {
      '@type': 'Organization',
      name: 'Meridian Table',
    },
  };
}
