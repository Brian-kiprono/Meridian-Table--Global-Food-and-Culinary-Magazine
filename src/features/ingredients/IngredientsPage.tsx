import { useEffect, useMemo, useState } from 'react';
import { useMagazine } from '../../app/providers/MagazineProvider';
import { Link } from '../../app/routes/router';
import { IngredientIllustration } from '../../components/media/IngredientIllustration';
import { ResponsiveImage } from '../../components/media/ResponsiveImage';
import { applyPageSeo } from '../../lib/seo';

export function IngredientsPage({ slug }: { slug?: string }) {
  const { ingredients, recipes } = useMagazine();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const activeIngredient = useMemo(() => {
    if (!slug) return null;
    return ingredients.find((i) => i.slug === slug) ?? null;
  }, [ingredients, slug]);

  useEffect(() => {
    if (activeIngredient) {
      applyPageSeo({
        title: `${activeIngredient.name} – Ingredient Encyclopedia | Meridian Table`,
        description: `${activeIngredient.origin}. ${activeIngredient.flavorProfile}`,
        path: `/ingredients/${activeIngredient.slug}`,
      });
    } else {
      applyPageSeo({
        title: 'Ingredient Encyclopedia – Meridian Table',
        description:
          'Reference encyclopedia of global culinary ingredients: origins, flavor profiles, storage, seasonality, and substitutions.',
        path: '/ingredients',
      });
    }
  }, [activeIngredient]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(ingredients.map((i) => i.category)))],
    [ingredients],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ingredients.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (q) {
        const text = `${item.name} ${item.botanicalName ?? ''} ${item.origin} ${item.flavorProfile}`.toLowerCase();
        return text.includes(q);
      }
      return true;
    });
  }, [ingredients, query, selectedCategory]);

  if (activeIngredient) {
    const linkedRecipes = recipes.filter((r) => activeIngredient.relatedRecipeSlugs.includes(r.slug));
    return (
      <article className="max-w-[1120px] mx-auto px-4 sm:px-8 py-12 space-y-10">
        <nav aria-label="Breadcrumb" className="text-xs text-[#6e6a63] flex items-center gap-2">
          <Link to="/" className="hover:text-[#171614]">Home</Link>
          <span>/</span>
          <Link to="/ingredients" className="hover:text-[#171614]">Ingredients</Link>
          <span>/</span>
          <span className="text-[#171614]">{activeIngredient.name}</span>
        </nav>

        <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-10 border-b border-[#e4ded3]">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs uppercase tracking-widest text-[#6e6a63]">
              {activeIngredient.category} · {activeIngredient.origin}
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614]">
              {activeIngredient.name}
            </h1>
            {activeIngredient.botanicalName && (
              <p className="font-editorial italic text-xl text-[#4a4741]">
                {activeIngredient.botanicalName}
              </p>
            )}
            <p className="text-base text-[#171614] leading-relaxed pt-2">
              <strong className="font-medium">Flavor Profile:</strong> {activeIngredient.flavorProfile}
            </p>
            <p className="text-sm text-[#4a4741] leading-relaxed">
              {activeIngredient.culturalRelevance}
            </p>
          </div>
          <div className="lg:col-span-5">
            {activeIngredient.mediaId ? (
              <ResponsiveImage mediaId={activeIngredient.mediaId} aspectClassName="aspect-[4/3]" />
            ) : (
              <IngredientIllustration kind={activeIngredient.illustrationKey} className="aspect-[4/3]" />
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#171614]">Culinary Uses</h2>
              <ul className="mt-3 space-y-2 text-sm text-[#4a4741] list-disc pl-4 leading-relaxed">
                {activeIngredient.culinaryUses.map((use) => (
                  <li key={use}>{use}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#171614]">Substitutions</h2>
              <ul className="mt-3 space-y-2 text-sm text-[#4a4741] list-disc pl-4 leading-relaxed">
                {activeIngredient.substitutions.map((sub) => (
                  <li key={sub}>{sub}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-[#f3efe7] border border-[#e4ded3] p-6 space-y-5 h-fit">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#6e6a63]">
                Seasonality &amp; Harvest
              </h3>
              <p className="text-sm text-[#171614] mt-1.5 leading-relaxed">
                {activeIngredient.seasonality}
              </p>
            </div>
            <div className="pt-4 border-t border-[#dfd7c9]">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#6e6a63]">
                Storage Guidance
              </h3>
              <p className="text-sm text-[#171614] mt-1.5 leading-relaxed">
                {activeIngredient.storageInstructions}
              </p>
            </div>
          </div>
        </div>

        {linkedRecipes.length > 0 && (
          <section className="pt-8 border-t border-[#e4ded3]">
            <h2 className="font-editorial text-2xl font-semibold text-[#171614] mb-4">
              Cook With {activeIngredient.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {linkedRecipes.map((rec) => (
                <Link
                  key={rec.id}
                  to={`/recipes/${rec.slug}`}
                  className="border border-[#e4ded3] bg-[#ffffff] p-5 hover:bg-[#f3efe7] transition-colors"
                >
                  <p className="text-xs text-[#6e6a63]">{rec.cuisine} · {rec.totalMinutes} min</p>
                  <p className="font-editorial text-xl font-semibold text-[#171614] mt-1">
                    {rec.title} →
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    );
  }

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-12">
      <header className="pb-8 border-b border-[#e4ded3]">
        <p className="text-xs uppercase tracking-widest text-[#6e6a63]">Reference Archive</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614] mt-2">
          Ingredient Encyclopedia
        </h1>
        <p className="text-base text-[#4a4741] max-w-2xl mt-3 leading-relaxed">
          Botanical origins, flavor architecture, harvest seasons, and sensible pantry substitutions.
        </p>

        <div className="mt-6 flex flex-col md:flex-row gap-4 md:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#244032] text-[#faf8f4]'
                    : 'bg-[#f1ede5] text-[#4a4741] hover:bg-[#e5dfd3]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="ingredient-search" className="sr-only">
              Search ingredients
            </label>
            <input
              id="ingredient-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search spice, grain, or origin..."
              className="w-full bg-[#ffffff] border border-[#d6cebe] px-3.5 py-2 text-sm text-[#171614]"
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-10">
        {filtered.map((item) => (
          <Link
            key={item.id}
            to={`/ingredients/${item.slug}`}
            className="group border border-[#e4ded3] bg-[#ffffff] hover:bg-[#f3efe7] transition-colors flex flex-col"
          >
            {item.mediaId && item.slug === 'saffron' ? (
              <ResponsiveImage mediaId={item.mediaId} aspectClassName="aspect-[4/3]" />
            ) : (
              <IngredientIllustration kind={item.illustrationKey} className="aspect-[4/3]" />
            )}
            <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] text-[#6e6a63]">{item.category}</p>
                <h2 className="font-editorial text-2xl font-semibold text-[#171614] mt-1 group-hover:text-[#244032]">
                  {item.name}
                </h2>
                <p className="text-xs text-[#6e6a63] mt-1">{item.origin}</p>
                <p className="text-sm text-[#4a4741] mt-2.5 line-clamp-3 leading-relaxed">
                  {item.flavorProfile}
                </p>
              </div>
              <span className="text-xs font-medium text-[#244032] pt-3 inline-block">
                Read Entry →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
