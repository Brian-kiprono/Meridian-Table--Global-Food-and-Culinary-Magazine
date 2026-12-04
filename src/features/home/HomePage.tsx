import { ArrowRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useMagazine } from '../../app/providers/MagazineProvider';
import { Link } from '../../app/routes/router';
import { ResponsiveImage } from '../../components/media/ResponsiveImage';
import { applyPageSeo } from '../../lib/seo';
import { NewsletterSchema } from '../../schemas/editorial';
import { formatMinutesLabel } from '../../utils/recipeMath';

export function HomePage() {
  const { recipes, stories, regions, chefs, issues, engagementViews, subscribeNewsletter, isNewsletterSubscribed } =
    useMagazine();

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  useEffect(() => {
    applyPageSeo({
      title: 'Meridian Table – International Culinary Magazine & Archive',
      description:
        'Travel the world through food with Meridian Table: long-form culinary journalism, tested regional recipes, an ingredient encyclopedia, and global food guides.',
      path: '/',
      imageSrc: '/src/assets/images/hero_sourdough_table_1796388692426.jpg',
      structuredData: {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Meridian Table',
        description:
          'An international culinary publication celebrating global food cultures, authentic recipes, and editorial gastronomy.',
      },
    });
  }, []);

  const leadStory = stories[0];
  const secondaryStories = stories.slice(1, 3);
  const archiveStories = stories.slice(3, 5);
  const currentIssue = issues[0];

  const popularItems = useMemo(() => {
    const combined = [
      ...recipes.map((r) => ({
        kind: 'Recipe' as const,
        title: r.title,
        meta: `${r.cuisine} · ${formatMinutesLabel(r.totalMinutes)}`,
        href: `/recipes/${r.slug}`,
        score: r.weeklyViews + (engagementViews[`recipe:${r.slug}`] ?? 0) * 15,
      })),
      ...stories.map((s) => ({
        kind: 'Story' as const,
        title: s.title,
        meta: `${s.category} · ${s.readingMinutes} min read`,
        href: `/stories/${s.slug}`,
        score: s.weeklyViews + (engagementViews[`story:${s.slug}`] ?? 0) * 15,
      })),
    ];
    return combined.sort((a, b) => b.score - a.score).slice(0, 5);
  }, [recipes, stories, engagementViews]);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = NewsletterSchema.safeParse({ email: newsletterEmail, frequency: 'weekly-dispatch' });
    if (!parsed.success) {
      setNewsletterError(parsed.error.issues[0]?.message ?? 'Please provide a valid email.');
      return;
    }
    setNewsletterError(null);
    subscribeNewsletter(parsed.data.email);
    setNewsletterSuccess(true);
    setNewsletterEmail('');
  };

  return (
    <div className="pb-12">
      {/* 1. Hero Editorial Cover Spread */}
      {leadStory && (
        <section className="max-w-[1320px] mx-auto px-4 sm:px-8 pt-8 sm:pt-12 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div className="space-y-5">
                <div className="text-xs uppercase tracking-widest text-[#6e6a63]">
                  <span>{currentIssue?.seasonLabel ?? 'Issue No. 14'}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{leadStory.category}</span>
                </div>

                <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-semibold text-[#171614] leading-[1.05] tracking-tight text-balance">
                  {leadStory.title}
                </h1>

                <p className="text-base sm:text-lg text-[#4a4741] leading-relaxed">
                  {leadStory.deck}
                </p>
              </div>

              <div className="pt-8 mt-8 border-t border-[#e4ded3] space-y-5">
                <div className="text-xs text-[#6e6a63]">
                  <span>By {leadStory.authorName}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{leadStory.publishedAt}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{leadStory.readingMinutes} min read</span>
                </div>

                <div className="flex flex-wrap items-center gap-5">
                  <Link
                    to={`/stories/${leadStory.slug}`}
                    className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#171614] text-[#faf8f4] text-sm font-medium hover:bg-[#244032] transition-colors whitespace-nowrap"
                  >
                    <span>Read Cover Feature</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/recipes/wild-fermented-country-sourdough"
                    className="text-sm font-medium text-[#244032] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    Make the Sourdough →
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Link to={`/stories/${leadStory.slug}`} className="block group">
                <ResponsiveImage
                  mediaId={leadStory.mediaId}
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  aspectClassName="aspect-[16/9] lg:h-full lg:aspect-auto min-h-[320px] lg:min-h-[470px]"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                />
              </Link>
            </div>
          </div>

          {/* Operational Editorial Utility Ribbon */}
          <div className="mt-10 pt-4 pb-4 border-y border-[#e4ded3] flex flex-wrap items-center justify-between gap-4 text-xs text-[#4a4741]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-semibold text-[#171614] uppercase tracking-widest">
                {currentIssue?.title ?? 'Issue No. 14 — Winter Hearth'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{recipes.length} Tested Recipes</span>
              <span aria-hidden="true">·</span>
              <span>7 Global Culinary Regions</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link to="/chefs" className="hover:text-[#244032] underline underline-offset-4">
                Contributors
              </Link>
              <Link to="/contact" className="hover:text-[#244032] underline underline-offset-4">
                Submit a Pitch
              </Link>
              <Link to="/account" className="hover:text-[#244032] underline underline-offset-4">
                Reader Account
              </Link>
              <Link to="/editorial-desk" className="hover:text-[#244032] underline underline-offset-4">
                Editorial Desk
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 2. Featured Culinary Stories (Asymmetric 3-Tier Broadsheet) */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 py-14">
        <div className="flex items-end justify-between gap-4 pb-5 border-b border-[#e4ded3]">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6e6a63]">Editorial Dispatches</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
              Featured Stories
            </h2>
          </div>
          <Link to="/stories" className="text-sm font-medium text-[#244032] hover:underline whitespace-nowrap">
            All Stories →
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8">
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {secondaryStories.map((story) => (
              <article key={story.id} className="group flex flex-col">
                <Link to={`/stories/${story.slug}`} className="block mb-4">
                  <ResponsiveImage
                    mediaId={story.mediaId}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    aspectClassName="aspect-[4/3]"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="text-xs text-[#6e6a63] mb-2">
                  <span>{story.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{story.readingMinutes} min read</span>
                </div>
                <h3 className="font-editorial text-2xl font-semibold text-[#171614] leading-snug text-balance">
                  <Link to={`/stories/${story.slug}`} className="hover:text-[#244032] transition-colors">
                    {story.title}
                  </Link>
                </h3>
                <p className="text-sm text-[#4a4741] leading-relaxed mt-2 flex-1">{story.subtitle}</p>
                <p className="text-xs text-[#6e6a63] mt-3">By {story.authorName}</p>
              </article>
            ))}
          </div>

          <aside className="lg:col-span-4 lg:border-l lg:border-[#e4ded3] lg:pl-8 flex flex-col justify-between space-y-8">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#6e6a63] mb-4">
                More From Issue No. 14 &amp; Archive
              </p>
              <div className="divide-y divide-[#e4ded3]">
                {archiveStories.map((story) => (
                  <article key={story.id} className="py-4 first:pt-0">
                    <div className="text-xs text-[#6e6a63] mb-1">
                      <span>{story.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{story.publishedAt}</span>
                    </div>
                    <h3 className="font-editorial text-xl font-semibold text-[#171614] leading-snug">
                      <Link to={`/stories/${story.slug}`} className="hover:text-[#244032] transition-colors">
                        {story.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[#4a4741] mt-1 line-clamp-2">{story.deck}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="bg-[#f3efe7] border border-[#e4ded3] p-6">
              <p className="text-xs uppercase tracking-widest text-[#6e6a63]">Popular This Week</p>
              <ol className="mt-4 space-y-3.5">
                {popularItems.map((item, idx) => (
                  <li key={item.href} className="flex items-baseline gap-3">
                    <span className="font-mono-num text-xs text-[#9f5b17] shrink-0">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <Link
                        to={item.href}
                        className="text-sm font-medium text-[#171614] hover:text-[#244032] transition-colors block leading-snug"
                      >
                        {item.title}
                      </Link>
                      <span className="text-xs text-[#6e6a63] block mt-0.5">
                        {item.kind} · {item.meta}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. Seasonal Inspiration & Digital Monograph Spotlight */}
      <section className="bg-[#171614] text-[#faf8f4] py-16 sm:py-20 my-6">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-widest text-[#c9bfa8]">
              Seasonal Monograph · Winter Table
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold leading-tight text-balance">
              Cold Water, Saffron Butter, and Whole-Spice Warmth
            </h2>
            <p className="text-base text-[#d6cebe] leading-relaxed">
              Winter cooking thrives on contrast: the crisp caramelization of dry-pack sea scallops
              against warm saffron emulsion, and whole green cardamom bloomed beside freshly grated
              turmeric rhizome.
            </p>
            <div className="flex flex-wrap gap-5 pt-2">
              <Link
                to="/recipes/seared-scallop-saffron-beurre-blanc"
                className="px-5 py-3 bg-[#faf8f4] text-[#171614] text-sm font-medium hover:bg-[#e8e1d3] transition-colors"
              >
                Explore Cover Recipe
              </Link>
              <Link
                to="/issues"
                className="px-5 py-3 border border-[#4a4741] text-[#faf8f4] text-sm font-medium hover:border-[#faf8f4] transition-colors"
              >
                Read Issue No. 14 Folio
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
            <Link to="/issues" className="block group">
              <ResponsiveImage
                mediaId="scallop_monograph"
                sizes="(max-width: 640px) 100vw, 28vw"
                aspectClassName="aspect-[3/4]"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <p className="text-xs text-[#c9bfa8] mt-2.5 italic font-editorial text-sm">
                Plate I — Pan-seared diver scallop with coastal sea fennel &amp; trout roe
              </p>
            </Link>
            <Link to="/ingredients/saffron" className="block group">
              <ResponsiveImage
                mediaId="saffron_spices"
                sizes="(max-width: 640px) 100vw, 28vw"
                aspectClassName="aspect-[3/4]"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <p className="text-xs text-[#c9bfa8] mt-2.5 italic font-editorial text-sm">
                Plate II — Crimson saffron stigmas, green cardamom &amp; fresh turmeric
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Latest Tested Recipes */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 py-14">
        <div className="flex items-end justify-between gap-4 pb-5 border-b border-[#e4ded3]">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6e6a63]">From the Test Kitchen</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
              Latest Tested Recipes
            </h2>
          </div>
          <Link to="/recipes" className="text-sm font-medium text-[#244032] hover:underline whitespace-nowrap">
            Browse All Recipes →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 pt-8">
          {recipes.slice(0, 6).map((recipe) => (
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
              <h3 className="font-editorial text-2xl font-semibold text-[#171614] leading-snug text-balance">
                <Link to={`/recipes/${recipe.slug}`} className="hover:text-[#244032] transition-colors">
                  {recipe.title}
                </Link>
              </h3>
              <p className="text-sm text-[#4a4741] leading-relaxed mt-2 flex-1">{recipe.subtitle}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Discover by Global Region */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 py-14 border-t border-[#e4ded3]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6e6a63]">Global Culinary Atlas</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
              Discover by Region
            </h2>
          </div>
          <Link to="/regions" className="text-sm font-medium text-[#244032] hover:underline whitespace-nowrap">
            Open Interactive Atlas →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#e4ded3] border border-[#e4ded3]">
          {regions.map((region) => (
            <Link
              key={region.slug}
              to={`/regions/${region.slug}`}
              className="bg-[#faf8f4] hover:bg-[#f3efe7] p-6 transition-colors flex flex-col justify-between min-h-[190px]"
            >
              <div>
                <p className="font-mono-num text-[11px] text-[#6e6a63]">{region.coordinatesLabel}</p>
                <h3 className="font-editorial text-2xl font-semibold text-[#171614] mt-2">
                  {region.name}
                </h3>
                <p className="text-sm text-[#4a4741] leading-relaxed mt-2 line-clamp-3">
                  {region.tagline}
                </p>
              </div>
              <span className="text-xs font-medium text-[#244032] mt-4 inline-block">
                Explore {region.subCuisines.length} regional traditions →
              </span>
            </Link>
          ))}
          <Link
            to="/ingredients"
            className="bg-[#244032] text-[#faf8f4] hover:bg-[#1b3126] p-6 transition-colors flex flex-col justify-between min-h-[190px]"
          >
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#c9bfa8]">Reference Library</p>
              <h3 className="font-editorial text-2xl font-semibold mt-2">
                Ingredient Encyclopedia
              </h3>
              <p className="text-sm text-[#e4ded3] leading-relaxed mt-2">
                Botanical profiles, harvest seasonality, substitutions, and aromatic pairing notes.
              </p>
            </div>
            <span className="text-xs font-medium mt-4 inline-block">Enter Encyclopedia →</span>
          </Link>
        </div>
      </section>

      {/* 6. Contributors & Editorial Voices */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 py-14 border-t border-[#e4ded3]">
        <div className="flex items-end justify-between gap-4 pb-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6e6a63]">
              Contributors &amp; Test Kitchen (Sample Editorial Profiles)
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
              Chefs &amp; Culinary Writers
            </h2>
          </div>
          <Link to="/chefs" className="text-sm font-medium text-[#244032] hover:underline whitespace-nowrap">
            View Directory →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {chefs.map((chef) => (
            <div key={chef.id} className="border border-[#e4ded3] bg-[#ffffff] p-5 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 bg-[#f3efe7] border border-[#e4ded3] flex items-center justify-center font-editorial text-lg font-semibold text-[#244032] mb-4">
                  {chef.monogram}
                </div>
                <h3 className="font-editorial text-xl font-semibold text-[#171614]">{chef.name}</h3>
                <p className="text-xs text-[#6e6a63] mt-0.5">{chef.country}</p>
                <p className="text-xs text-[#4a4741] leading-relaxed mt-3">{chef.specialization}</p>
              </div>
              <Link
                to="/chefs"
                className="text-xs font-medium text-[#244032] hover:underline mt-4 inline-block"
              >
                Read Bio →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Newsletter Section */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 pt-6">
        <div className="border border-[#d6cebe] bg-[#f3efe7] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#6e6a63]">The Sunday Dispatch</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#171614]">
              A weekly letter on global ingredients, field notes, and seasonal craft.
            </h2>
            <p className="text-sm text-[#4a4741] max-w-xl">
              Zero algorithmic noise. One considered culinary essay and one deeply tested regional
              recipe delivered every Sunday morning.
            </p>
          </div>
          <form onSubmit={handleNewsletter} className="lg:col-span-5 space-y-2.5" noValidate>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="home-newsletter-email" className="sr-only">
                Email address for Sunday Dispatch
              </label>
              <input
                id="home-newsletter-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 bg-[#faf8f4] border border-[#d6cebe] px-4 py-3 text-sm text-[#171614]"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#244032] text-[#faf8f4] text-sm font-medium hover:bg-[#1b3126] transition-colors whitespace-nowrap cursor-pointer"
              >
                Join Dispatch
              </button>
            </div>
            {newsletterError && <p className="text-xs text-[#9a2e1a]">{newsletterError}</p>}
            {(newsletterSuccess || isNewsletterSubscribed) && !newsletterError && (
              <p className="text-xs text-[#244032]">
                Subscribed locally. Configure an email provider in .env for live newsletter delivery.
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
