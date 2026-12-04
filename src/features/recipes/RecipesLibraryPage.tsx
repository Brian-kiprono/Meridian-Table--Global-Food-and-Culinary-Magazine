import { useEffect, useMemo, useState } from 'react';
import { useMagazine } from '../../app/providers/MagazineProvider';
import { Link } from '../../app/routes/router';
import { ResponsiveImage } from '../../components/media/ResponsiveImage';
import { applyPageSeo } from '../../lib/seo';
import type { RecipeCategory, RecipeDifficulty, RegionSlug } from '../../types/editorial';
import { formatMinutesLabel } from '../../utils/recipeMath';

const CATEGORIES: Array<'All' | RecipeCategory> = [
  'All',
  'Breakfast',
  'Lunch',
  'Dinner',
  'Baking',
  'Vegetarian',
  'Vegan',
  'Seafood',
  'Traditional dishes',
  'Fine dining',
  'Quick meals',
];

const DIFFICULTIES: Array<'All' | RecipeDifficulty> = ['All', 'Accessible', 'Intermediate', 'Craft Intensive'];

export function RecipesLibraryPage() {
  const { recipes, regions } = useMagazine();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | RecipeCategory>('All');
  const [selectedRegion, setSelectedRegion] = useState<'all' | RegionSlug>('all');
  const [selectedDietary, setSelectedDietary] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'All' | RecipeDifficulty>('All');
  const [maxMinutes, setMaxMinutes] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'popular' | 'quickest' | 'newest'>('popular');
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    applyPageSeo({
      title: 'Recipes Library – Meridian Table',
      description:
        'Browse tested international recipes filtered by cuisine, region, dietary needs, preparation time, and ingredient.',
      path: '/recipes',
    });
  }, []);

  const dietaryOptions = useMemo(() => {
    const set = new Set<string>();
    recipes.forEach((r) => r.dietaryTags.forEach((t) => set.add(t)));
    return ['All', ...Array.from(set)];
  }, [recipes]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = recipes.filter((recipe) => {
      if (selectedCategory !== 'All' && !recipe.categories.includes(selectedCategory)) return false;
      if (selectedRegion !== 'all' && recipe.regionSlug !== selectedRegion) return false;
      if (selectedDietary !== 'All' && !recipe.dietaryTags.includes(selectedDietary)) return false;
      if (selectedDifficulty !== 'All' && recipe.difficulty !== selectedDifficulty) return false;
      if (maxMinutes > 0 && recipe.totalMinutes > maxMinutes) return false;

      if (q) {
        const haystack = [
          recipe.title,
          recipe.subtitle,
          recipe.cuisine,
          ...recipe.ingredients.map((i) => i.name),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'quickest') {
      return [...list].sort((a, b) => a.totalMinutes - b.totalMinutes);
    }
    if (sortBy === 'newest') {
      return [...list].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    }
    return [...list].sort((a, b) => b.weeklyViews - a.weeklyViews);
  }, [recipes, query, selectedCategory, selectedRegion, selectedDietary, selectedDifficulty, maxMinutes, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedRegion('all');
    setSelectedDietary('All');
    setSelectedDifficulty('All');
    setMaxMinutes(0);
    setSortBy('popular');
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-12">
      <header className="pb-8 border-b border-[#e4ded3]">
        <p className="text-xs uppercase tracking-widest text-[#6e6a63]">The Culinary Library</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614] mt-2">
          Tested International Recipes
        </h1>
        <p className="text-base text-[#4a4741] max-w-2xl mt-3 leading-relaxed">
          Every recipe is weighed, tested for scaling accuracy, and documented with equipment,
          substitutions, allergen notices, and step timers.
        </p>
      </header>

      {/* Filter Toolbar */}
      <section aria-label="Recipe Filters" className="py-6 border-b border-[#e4ded3] space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-4">
            <label htmlFor="recipe-search" className="block text-xs text-[#6e6a63] mb-1.5">
              Search dish, cuisine, or ingredient
            </label>
            <input
              id="recipe-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., saffron, kombu, sourdough..."
              className="w-full bg-[#ffffff] border border-[#d6cebe] px-3.5 py-2.5 text-sm text-[#171614]"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="recipe-region" className="block text-xs text-[#6e6a63] mb-1.5">
              Region
            </label>
            <select
              id="recipe-region"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value as 'all' | RegionSlug)}
              className="w-full bg-[#ffffff] border border-[#d6cebe] px-3 py-2.5 text-sm text-[#171614]"
            >
              <option value="all">All Regions</option>
              {regions.map((r) => (
                <option key={r.slug} value={r.slug}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="recipe-dietary" className="block text-xs text-[#6e6a63] mb-1.5">
              Dietary
            </label>
            <select
              id="recipe-dietary"
              value={selectedDietary}
              onChange={(e) => setSelectedDietary(e.target.value)}
              className="w-full bg-[#ffffff] border border-[#d6cebe] px-3 py-2.5 text-sm text-[#171614]"
            >
              {dietaryOptions.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="recipe-time" className="block text-xs text-[#6e6a63] mb-1.5">
              Max Time
            </label>
            <select
              id="recipe-time"
              value={maxMinutes}
              onChange={(e) => setMaxMinutes(Number(e.target.value))}
              className="w-full bg-[#ffffff] border border-[#d6cebe] px-3 py-2.5 text-sm text-[#171614]"
            >
              <option value={0}>Any Duration</option>
              <option value={45}>Up to 45 min</option>
              <option value={75}>Up to 75 min</option>
              <option value={120}>Up to 2 hours</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="recipe-sort" className="block text-xs text-[#6e6a63] mb-1.5">
              Sort By
            </label>
            <select
              id="recipe-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'popular' | 'quickest' | 'newest')}
              className="w-full bg-[#ffffff] border border-[#d6cebe] px-3 py-2.5 text-sm text-[#171614]"
            >
              <option value="popular">Most Popular</option>
              <option value="quickest">Quickest Total Time</option>
              <option value="newest">Most Recent</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Recipe categories">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#244032] text-[#faf8f4]'
                      : 'bg-[#f1ede5] text-[#4a4741] hover:bg-[#e5dfd3] hover:text-[#171614]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="recipe-difficulty" className="sr-only">
              Difficulty
            </label>
            <select
              id="recipe-difficulty"
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value as 'All' | RecipeDifficulty)}
              className="bg-[#ffffff] border border-[#d6cebe] px-3 py-1.5 text-xs text-[#171614]"
            >
              {DIFFICULTIES.map((diff) => (
                <option key={diff} value={diff}>
                  {diff === 'All' ? 'All Skill Levels' : diff}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs text-[#6e6a63] hover:text-[#171614] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Reset
            </button>
          </div>
        </div>
      </section>

      <div className="py-5 text-xs text-[#6e6a63]">
        Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} recipes
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center border border-[#e4ded3] bg-[#f3efe7] space-y-3">
          <p className="font-editorial text-2xl text-[#171614]">No recipes match those filters</p>
          <p className="text-sm text-[#4a4741]">
            Try broadening your time limit, dietary filter, or ingredient search.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 px-5 py-2.5 bg-[#171614] text-[#faf8f4] text-xs font-medium cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filtered.slice(0, visibleCount).map((recipe) => (
              <article key={recipe.id} className="group flex flex-col">
                <Link to={`/recipes/${recipe.slug}`} className="block mb-4">
                  <ResponsiveImage
                    mediaId={recipe.mediaId}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    aspectClassName="aspect-[4/3]"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="text-xs text-[#6e6a63] mb-1.5">
                  <span>{recipe.cuisine}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{formatMinutesLabel(recipe.totalMinutes)}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{recipe.difficulty}</span>
                </div>
                <h2 className="font-editorial text-2xl font-semibold text-[#171614] leading-snug">
                  <Link to={`/recipes/${recipe.slug}`} className="hover:text-[#244032] transition-colors">
                    {recipe.title}
                  </Link>
                </h2>
                <p className="text-sm text-[#4a4741] leading-relaxed mt-2 flex-1">{recipe.subtitle}</p>
                <div className="text-xs text-[#6e6a63] mt-3">
                  Serves {recipe.defaultServings} · {recipe.dietaryTags.join(' · ') || 'Traditional'}
                </div>
              </article>
            ))}
          </div>

          {visibleCount < filtered.length && (
            <div className="pt-12 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 6)}
                className="px-6 py-3 border border-[#171614] text-sm font-medium text-[#171614] hover:bg-[#171614] hover:text-[#faf8f4] transition-colors cursor-pointer"
              >
                Load More Recipes
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
