import { useEffect } from 'react';
import { useMagazine } from '../../app/providers/MagazineProvider';
import { Link } from '../../app/routes/router';
import { applyPageSeo } from '../../lib/seo';

export function ChefsPage() {
  const { chefs, recipes, stories } = useMagazine();

  useEffect(() => {
    applyPageSeo({
      title: 'Chefs & Culinary Contributors – Meridian Table',
      description:
        'Meet Meridian Table test kitchen cooks, writers, and culinary researchers documenting global food traditions.',
      path: '/chefs',
    });
  }, []);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12 space-y-10">
      <header className="pb-8 border-b border-[#e4ded3] space-y-3">
        <p className="text-xs uppercase tracking-widest text-[#6e6a63]">Editorial Voices</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614]">
          Chefs &amp; Culinary Contributors
        </h1>
        <p className="text-base text-[#4a4741] max-w-2xl leading-relaxed">
          Our editorial contributors test recipes, document regional techniques, and trace ingredient
          provenance across continents.
        </p>
        <p className="text-xs text-[#6e6a63] bg-[#f3efe7] border border-[#e4ded3] px-4 py-2.5 inline-block">
          Editorial Transparency Notice: The contributor profiles below are sample publication
          identities created for demonstration content rather than claims about real-world restaurants.
        </p>
      </header>

      <div className="divide-y divide-[#e4ded3]">
        {chefs.map((chef) => {
          const chefRecipes = recipes.filter((r) => chef.publishedRecipeSlugs.includes(r.slug));
          const chefStories = stories.filter((s) => chef.publishedStorySlugs.includes(s.slug));

          return (
            <article key={chef.id} className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 flex items-start gap-4">
                <div className="w-16 h-16 bg-[#244032] text-[#faf8f4] flex items-center justify-center font-editorial text-2xl font-semibold shrink-0">
                  {chef.monogram}
                </div>
                <div>
                  <h2 className="font-editorial text-3xl font-semibold text-[#171614]">{chef.name}</h2>
                  <p className="text-xs text-[#6e6a63] mt-1">{chef.roleTitle}</p>
                  <p className="text-xs font-medium text-[#244032] mt-1">{chef.country}</p>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <p className="text-sm text-[#4a4741] leading-relaxed">{chef.biography}</p>
                <p className="text-xs text-[#6e6a63]">
                  <strong className="text-[#171614]">Specialization:</strong> {chef.specialization}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {chefRecipes.map((rec) => (
                    <Link
                      key={rec.id}
                      to={`/recipes/${rec.slug}`}
                      className="border border-[#e4ded3] bg-[#ffffff] hover:bg-[#f3efe7] p-4 transition-colors"
                    >
                      <p className="text-[11px] text-[#6e6a63]">Published Recipe</p>
                      <p className="font-editorial text-lg font-semibold text-[#171614] mt-0.5">
                        {rec.title} →
                      </p>
                    </Link>
                  ))}
                  {chefStories.map((st) => (
                    <Link
                      key={st.id}
                      to={`/stories/${st.slug}`}
                      className="border border-[#e4ded3] bg-[#ffffff] hover:bg-[#f3efe7] p-4 transition-colors"
                    >
                      <p className="text-[11px] text-[#6e6a63]">Published Essay</p>
                      <p className="font-editorial text-lg font-semibold text-[#171614] mt-0.5">
                        {st.title} →
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
