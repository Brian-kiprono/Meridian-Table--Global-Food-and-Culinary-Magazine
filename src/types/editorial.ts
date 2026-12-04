export type ContentStatus = 'draft' | 'in_review' | 'scheduled' | 'published' | 'archived';

export type UserRole = 'reader' | 'contributor' | 'editor' | 'administrator';

export type RegionSlug =
  | 'africa'
  | 'europe'
  | 'asia'
  | 'north-america'
  | 'south-america'
  | 'middle-east'
  | 'oceania';

export type RecipeCategory =
  | 'Breakfast'
  | 'Lunch'
  | 'Dinner'
  | 'Desserts'
  | 'Baking'
  | 'Snacks'
  | 'Vegetarian'
  | 'Vegan'
  | 'Seafood'
  | 'Meat'
  | 'Plant-based'
  | 'Traditional dishes'
  | 'Quick meals'
  | 'Fine dining'
  | 'Drinks';

export type RecipeDifficulty = 'Accessible' | 'Intermediate' | 'Craft Intensive';

export type IngredientScaleMode = 'linear' | 'fixed' | 'to-taste';

export interface MediaAsset {
  id: string;
  basePath: string;
  fallbackSrc: string;
  alt: string;
  caption?: string;
  credit?: string;
  width: number;
  height: number;
  aspectRatio: '16/9' | '4/3' | '3/4' | '1/1';
}

export interface RecipeIngredient {
  id: string;
  name: string;
  amount: number | null;
  unit: string;
  preparation?: string;
  scaleMode: IngredientScaleMode;
  group?: string;
}

export interface RecipeStep {
  stepNumber: number;
  title: string;
  instruction: string;
  timerMinutes?: number;
  tip?: string;
}

export interface NutritionEstimate {
  basis: 'estimated';
  caloriesPerServing: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  note: string;
}

export interface Recipe {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  intro: string;
  authorId: string;
  authorName: string;
  cuisine: string;
  regionSlug: RegionSlug;
  categories: RecipeCategory[];
  dietaryTags: string[];
  prepMinutes: number;
  cookMinutes: number;
  totalMinutes: number;
  difficulty: RecipeDifficulty;
  defaultServings: number;
  servingsUnit: string;
  mediaId: string;
  publishedAt: string;
  issueNumber: number;
  status: ContentStatus;
  weeklyViews: number;
  equipment: string[];
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  cookingTips: string[];
  substitutions: string[];
  storageInstructions: string;
  allergens: string[];
  nutrition: NutritionEstimate;
  relatedRecipeSlugs: string[];
}

export type StoryCategory =
  | 'Food Culture'
  | 'Culinary History'
  | 'Food Science'
  | 'Traditional Cooking'
  | 'Food Sustainability'
  | 'Ingredients'
  | 'Gastronomy'
  | 'Culinary Travel'
  | 'Modern Techniques';

export interface StorySection {
  heading?: string;
  paragraphs: string[];
  pullQuote?: string;
  figure?: {
    mediaId: string;
    caption: string;
    figureNumber: string;
  };
}

export interface Story {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  deck: string;
  category: StoryCategory;
  regionSlug: RegionSlug;
  authorId: string;
  authorName: string;
  publishedAt: string;
  readingMinutes: number;
  issueNumber: number;
  mediaId: string;
  featured: boolean;
  status: ContentStatus;
  weeklyViews: number;
  sections: StorySection[];
  footnotes: string[];
  relatedStorySlugs: string[];
  relatedRecipeSlugs: string[];
}

export interface IngredientEntry {
  id: string;
  slug: string;
  name: string;
  botanicalName?: string;
  category: 'Spices & Aromatics' | 'Sea Vegetables & Umami' | 'Grains & Flours' | 'Dairy & Ferments' | 'Salts & Minerals';
  origin: string;
  regionSlug: RegionSlug;
  flavorProfile: string;
  culinaryUses: string[];
  storageInstructions: string;
  seasonality: string;
  substitutions: string[];
  culturalRelevance: string;
  relatedRecipeSlugs: string[];
  mediaId?: string;
  illustrationKey: 'saffron' | 'kombu' | 'wheat' | 'cardamom' | 'turmeric' | 'parmigiano' | 'pepper' | 'salt';
}

export interface RegionalSubCuisine {
  name: string;
  area: string;
  description: string;
  signatureDishes: string[];
}

export interface RegionGuide {
  slug: RegionSlug;
  name: string;
  coordinatesLabel: string;
  tagline: string;
  introduction: string;
  foodHistory: string;
  cookingTraditions: string[];
  commonIngredients: string[];
  subCuisines: RegionalSubCuisine[];
  mediaId: string;
  mapPosition: { x: number; y: number };
}

export interface ChefProfile {
  id: string;
  slug: string;
  name: string;
  roleTitle: string;
  isEditorialSample: boolean;
  editorialNote: string;
  specialization: string;
  country: string;
  regionSlug: RegionSlug;
  biography: string;
  signatureDishes: string[];
  publishedRecipeSlugs: string[];
  publishedStorySlugs: string[];
  monogram: string;
}

export interface MagazineIssue {
  issueNumber: number;
  slug: string;
  title: string;
  theme: string;
  publicationDate: string;
  seasonLabel: string;
  editorialIntro: string;
  coverMediaId: string;
  featuredStorySlugs: string[];
  featuredRecipeSlugs: string[];
}

export interface UserProfile {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  authMode: 'local-sandbox' | 'firebase' | 'supabase';
  newsletterSubscribed: boolean;
  preferredUnits: 'metric' | 'imperial';
  savedRecipeSlugs: string[];
  savedStorySlugs: string[];
  readingHistory: Array<{
    type: 'recipe' | 'story';
    slug: string;
    title: string;
    visitedAt: string;
  }>;
  createdAt: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  inquiryType: 'Recipe Proposal' | 'Culinary Article' | 'Photography' | 'Collaboration' | 'Editorial Enquiry';
  regionFocus: string;
  subject: string;
  message: string;
  submittedAt: string;
  deliveryMethod: 'endpoint' | 'mailto-fallback';
}
