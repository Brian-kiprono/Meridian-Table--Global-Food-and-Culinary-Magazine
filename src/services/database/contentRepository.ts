import { CHEFS } from '../../data/chefs';
import { INGREDIENTS } from '../../data/ingredients';
import { ISSUES } from '../../data/issues';
import { RECIPES } from '../../data/recipes';
import { REGIONS } from '../../data/regions';
import { STORIES } from '../../data/stories';
import type {
  ChefProfile,
  ContentStatus,
  IngredientEntry,
  MagazineIssue,
  Recipe,
  RegionGuide,
  Story,
} from '../../types/editorial';

export interface IContentRepository {
  readonly providerName: string;
  getRecipes(options?: { includeDrafts?: boolean }): Recipe[];
  getRecipeBySlug(slug: string, includeDrafts?: boolean): Recipe | undefined;
  getStories(options?: { includeDrafts?: boolean }): Story[];
  getStoryBySlug(slug: string, includeDrafts?: boolean): Story | undefined;
  getIngredients(): IngredientEntry[];
  getIngredientBySlug(slug: string): IngredientEntry | undefined;
  getRegions(): RegionGuide[];
  getRegionBySlug(slug: string): RegionGuide | undefined;
  getChefs(): ChefProfile[];
  getChefBySlug(slug: string): ChefProfile | undefined;
  getIssues(): MagazineIssue[];
  getIssueBySlug(slug: string): MagazineIssue | undefined;
  saveSandboxRecipeDraft(recipe: Recipe): void;
  saveSandboxStoryDraft(story: Story): void;
  updateSandboxContentStatus(kind: 'recipe' | 'story', id: string, status: ContentStatus): void;
  deleteSandboxDraft(kind: 'recipe' | 'story', id: string): void;
  recordView(kind: 'recipe' | 'story', slug: string): void;
  getWeeklyEngagementCounts(): Record<string, number>;
}

const SANDBOX_RECIPES_KEY = 'meridian_sandbox_recipes_v1';
const SANDBOX_STORIES_KEY = 'meridian_sandbox_stories_v1';
const SANDBOX_STATUS_OVERRIDES_KEY = 'meridian_sandbox_status_v1';
const ENGAGEMENT_KEY = 'meridian_engagement_views_v1';

function safeReadJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

/**
 * LocalContentRepository serves immediate structured editorial data and optionally merges
 * browser-local sandbox drafts created in the Editorial Desk. Replaceable by a Supabase or
 * Firebase repository implementing IContentRepository without changing UI components.
 */
export class LocalContentRepository implements IContentRepository {
  readonly providerName = 'Local Structured Editorial Repository';

  private getStatusOverrides(): Record<string, ContentStatus> {
    return safeReadJson<Record<string, ContentStatus>>(SANDBOX_STATUS_OVERRIDES_KEY, {});
  }

  getRecipes(options?: { includeDrafts?: boolean }): Recipe[] {
    const sandboxRecipes = safeReadJson<Recipe[]>(SANDBOX_RECIPES_KEY, []);
    const overrides = this.getStatusOverrides();
    const combined = [...sandboxRecipes, ...RECIPES].map((item) => ({
      ...item,
      status: overrides[item.id] ?? item.status,
    }));

    if (options?.includeDrafts) {
      return combined;
    }
    return combined.filter((r) => r.status === 'published');
  }

  getRecipeBySlug(slug: string, includeDrafts = false): Recipe | undefined {
    return this.getRecipes({ includeDrafts }).find((r) => r.slug === slug);
  }

  getStories(options?: { includeDrafts?: boolean }): Story[] {
    const sandboxStories = safeReadJson<Story[]>(SANDBOX_STORIES_KEY, []);
    const overrides = this.getStatusOverrides();
    const combined = [...sandboxStories, ...STORIES].map((item) => ({
      ...item,
      status: overrides[item.id] ?? item.status,
    }));

    if (options?.includeDrafts) {
      return combined;
    }
    return combined.filter((s) => s.status === 'published');
  }

  getStoryBySlug(slug: string, includeDrafts = false): Story | undefined {
    return this.getStories({ includeDrafts }).find((s) => s.slug === slug);
  }

  getIngredients(): IngredientEntry[] {
    return INGREDIENTS;
  }

  getIngredientBySlug(slug: string): IngredientEntry | undefined {
    return INGREDIENTS.find((i) => i.slug === slug);
  }

  getRegions(): RegionGuide[] {
    return REGIONS;
  }

  getRegionBySlug(slug: string): RegionGuide | undefined {
    return REGIONS.find((r) => r.slug === slug);
  }

  getChefs(): ChefProfile[] {
    return CHEFS;
  }

  getChefBySlug(slug: string): ChefProfile | undefined {
    return CHEFS.find((c) => c.slug === slug);
  }

  getIssues(): MagazineIssue[] {
    return ISSUES;
  }

  getIssueBySlug(slug: string): MagazineIssue | undefined {
    return ISSUES.find((i) => i.slug === slug);
  }

  saveSandboxRecipeDraft(recipe: Recipe): void {
    const existing = safeReadJson<Recipe[]>(SANDBOX_RECIPES_KEY, []);
    const next = [recipe, ...existing.filter((r) => r.id !== recipe.id)];
    safeWriteJson(SANDBOX_RECIPES_KEY, next);
  }

  saveSandboxStoryDraft(story: Story): void {
    const existing = safeReadJson<Story[]>(SANDBOX_STORIES_KEY, []);
    const next = [story, ...existing.filter((s) => s.id !== story.id)];
    safeWriteJson(SANDBOX_STORIES_KEY, next);
  }

  updateSandboxContentStatus(_kind: 'recipe' | 'story', id: string, status: ContentStatus): void {
    const overrides = this.getStatusOverrides();
    overrides[id] = status;
    safeWriteJson(SANDBOX_STATUS_OVERRIDES_KEY, overrides);
  }

  deleteSandboxDraft(kind: 'recipe' | 'story', id: string): void {
    if (kind === 'recipe') {
      const existing = safeReadJson<Recipe[]>(SANDBOX_RECIPES_KEY, []);
      safeWriteJson(
        SANDBOX_RECIPES_KEY,
        existing.filter((r) => r.id !== id),
      );
    } else {
      const existing = safeReadJson<Story[]>(SANDBOX_STORIES_KEY, []);
      safeWriteJson(
        SANDBOX_STORIES_KEY,
        existing.filter((s) => s.id !== id),
      );
    }
  }

  recordView(kind: 'recipe' | 'story', slug: string): void {
    const map = safeReadJson<Record<string, number>>(ENGAGEMENT_KEY, {});
    const key = `${kind}:${slug}`;
    map[key] = (map[key] ?? 0) + 1;
    safeWriteJson(ENGAGEMENT_KEY, map);
  }

  getWeeklyEngagementCounts(): Record<string, number> {
    return safeReadJson<Record<string, number>>(ENGAGEMENT_KEY, {});
  }
}

export const contentRepository: IContentRepository = new LocalContentRepository();
