import { useEffect, useMemo } from 'react';
import { useMagazine } from '../../app/providers/MagazineProvider';
import { Link, useRouter } from '../../app/routes/router';
import { ResponsiveImage } from '../../components/media/ResponsiveImage';
import { applyPageSeo } from '../../lib/seo';
import type { RegionSlug } from '../../types/editorial';

export function RegionsAtlasPage({ slug }: { slug?: string }) {
  const { regions, recipes, stories } = useMagazine();
  const { navigate } = useRouter();

  const activeRegion = useMemo(() => {
    if (!slug) return regions[0];
    return regions.find((r) => r.slug === slug) ?? regions[0];
  }, [regions, slug]);

  useEffect(() => {
    if (!activeRegion) return;
    applyPageSeo({
      title: slug
        ? `${activeRegion.name} Culinary Guide – Meridian Table`
        : 'Global Food Atlas – Meridian Table',
      description: activeRegion.tagline,
      path: slug ? `/regions/${activeRegion.slug}` : '/regions',
    });
  }, [activeRegion, slug]);

  if (!activeRegion) return null;

  const regionRecipes = recipes.filter((r) => r.regionSlug === activeRegion.slug);
  const regionStories = stories.filter((s) => s.regionSlug === activeRegion.slug);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-12 space-y-12">
      <header className="pb-8 border-b border-[#e4ded3]">
        <p className="text-xs uppercase tracking-widest text-[#6e6a63]">Global Culinary Atlas</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614] mt-2">
          Regional Food Traditions &amp; Geography
        </h1>
        <p className="text-base text-[#4a4741] max-w-2xl mt-3 leading-relaxed">
          Explore seven broad geographic regions and the distinct sub-regional kitchens within them.
          Select a coordinate on the atlas or choose a region below.
        </p>
      </header>

      {/* Lightweight Interactive Cartographic Atlas */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 border border-[#d6cebe] bg-[#f3efe7] p-4 sm:p-6">
          <div className="flex items-center justify-between text-xs text-[#6e6a63] mb-3">
            <span>Cartographic Plate · World Food Regions</span>
            <span className="font-mono-num">{activeRegion.coordinatesLabel}</span>
          </div>

          <div className="relative aspect-[16/9] bg-[#faf8f4] border border-[#e4ded3] overflow-hidden">
            {/* Subtle Latitude/Longitude Graticule & Simplified Continental Outlines */}
            <svg
              viewBox="0 0 100 60"
              className="w-full h-full"
              role="img"
              aria-label="Interactive global culinary region map"
            >
              {/* Graticule grid */}
              <g stroke="#e4ded3" strokeWidth="0.25">
                <line x1="0" y1="15" x2="100" y2="15" />
                <line x1="0" y1="30" x2="100" y2="30" strokeDasharray="1 1" />
                <line x1="0" y1="45" x2="100" y2="45" />
                <line x1="25" y1="0" x2="25" y2="60" />
                <line x1="50" y1="0" x2="50" y2="60" strokeDasharray="1 1" />
                <line x1="75" y1="0" x2="75" y2="60" />
              </g>

              {/* Simplified landmass silhouettes */}
              <g fill="#ebe5da" stroke="#d6cebe" strokeWidth="0.35">
                {/* North America */}
                <path d="M8,10 L28,8 L33,18 L25,29 L18,28 L12,20 Z" />
                {/* South America */}
                <path d="M25,33 L36,34 L38,44 L31,54 L26,48 Z" />
                {/* Europe */}
                <path d="M43,10 L57,10 L56,21 L44,22 Z" />
                {/* Africa */}
                <path d="M44,25 L57,26 L61,36 L54,50 L46,42 L43,32 Z" />
                {/* Middle East */}
                <path d="M56,22 L64,23 L63,31 L56,29 Z" />
                {/* Asia */}
                <path d="M59,10 L87,12 L89,27 L76,34 L65,30 L61,20 Z" />
                {/* Oceania */}
                <path d="M77,40 L90,41 L92,50 L80,51 Z" />
              </g>

              {/* Interactive Region Pins */}
              {regions.map((region) => {
                const isSelected = region.slug === activeRegion.slug;
                const cx = region.mapPosition.x;
                const cy = region.mapPosition.y * 0.6;
                return (
                  <g
                    key={region.slug}
                    className="cursor-pointer"
                    onClick={() => navigate(`/regions/${region.slug}`)}
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 3.2 : 2.1}
                      fill={isSelected ? '#244032' : '#9f5b17'}
                      opacity={isSelected ? 1 : 0.85}
                    />
                    <text
                      x={cx}
                      y={cy - 3.6}
                      textAnchor="middle"
                      fontSize="2.7"
                      fontWeight={isSelected ? '700' : '500'}
                      fill="#171614"
                    >
                      {region.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex flex-wrap gap-2 mt-4" role="tablist" aria-label="Select region">
            {regions.map((region) => {
              const active = region.slug === activeRegion.slug;
              return (
                <button
                  key={region.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => navigate(`/regions/${region.slug}`)}
                  className={`px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#244032] text-[#faf8f4]'
                      : 'bg-[#faf8f4] border border-[#d6cebe] text-[#171614] hover:bg-[#e5dfd3]'
                  }`}
                >
                  {region.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <p className="font-mono-num text-xs text-[#6e6a63]">{activeRegion.coordinatesLabel}</p>
          <h2 className="font-editorial text-4xl font-semibold text-[#171614]">
            {activeRegion.name}
          </h2>
          <p className="text-base text-[#171614] leading-relaxed font-medium">
            {activeRegion.tagline}
          </p>
          <p className="text-sm text-[#4a4741] leading-relaxed">{activeRegion.introduction}</p>

          <ResponsiveImage
            mediaId={activeRegion.mediaId}
            aspectClassName="aspect-[4/3]"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Regional Diversity & History */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-[#e4ded3]">
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h3 className="font-editorial text-2xl font-semibold text-[#171614]">
              Food History &amp; Staples
            </h3>
            <p className="text-sm text-[#4a4741] leading-relaxed mt-2">
              {activeRegion.foodHistory}
            </p>
          </div>

          <div>
            <h3 className="font-editorial text-xl font-semibold text-[#171614]">
              Key Cooking Traditions
            </h3>
            <ul className="mt-2 space-y-2 text-sm text-[#4a4741] list-disc pl-4 leading-relaxed">
              {activeRegion.cookingTraditions.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-editorial text-xl font-semibold text-[#171614]">
              Common Pantry Ingredients
            </h3>
            <p className="text-sm text-[#4a4741] leading-relaxed mt-2">
              {activeRegion.commonIngredients.join(' · ')}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <h3 className="font-editorial text-2xl font-semibold text-[#171614]">
            Sub-Regional Culinary Diversity
          </h3>
          <div className="divide-y divide-[#e4ded3] border-y border-[#e4ded3]">
            {activeRegion.subCuisines.map((sub) => (
              <div key={sub.name} className="py-5 space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-editorial text-xl font-semibold text-[#171614]">{sub.name}</h4>
                  <span className="text-xs text-[#6e6a63]">{sub.area}</span>
                </div>
                <p className="text-sm text-[#4a4741] leading-relaxed">{sub.description}</p>
                <p className="text-xs text-[#244032]">
                  Notable dishes: {sub.signatureDishes.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Regional Recipes & Stories */}
      {(regionRecipes.length > 0 || regionStories.length > 0) && (
        <section className="pt-8 border-t border-[#e4ded3] space-y-6">
          <h3 className="font-editorial text-3xl font-semibold text-[#171614]">
            Recipes &amp; Dispatches from {activeRegion.name}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {regionRecipes.map((rec) => (
              <Link
                key={rec.id}
                to={`/recipes/${rec.slug}`}
                className="group border border-[#e4ded3] bg-[#ffffff] p-5 hover:bg-[#f3efe7] transition-colors"
              >
                <p className="text-xs text-[#6e6a63]">Recipe · {rec.cuisine}</p>
                <h4 className="font-editorial text-xl font-semibold text-[#171614] mt-1 group-hover:text-[#244032]">
                  {rec.title}
                </h4>
                <p className="text-xs text-[#4a4741] mt-2 line-clamp-2">{rec.subtitle}</p>
              </Link>
            ))}
            {regionStories.map((st) => (
              <Link
                key={st.id}
                to={`/stories/${st.slug}`}
                className="group border border-[#e4ded3] bg-[#ffffff] p-5 hover:bg-[#f3efe7] transition-colors"
              >
                <p className="text-xs text-[#6e6a63]">Story · {st.category}</p>
                <h4 className="font-editorial text-xl font-semibold text-[#171614] mt-1 group-hover:text-[#244032]">
                  {st.title}
                </h4>
                <p className="text-xs text-[#4a4741] mt-2 line-clamp-2">{st.subtitle}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
