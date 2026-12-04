import { useEffect } from 'react';
import { Link } from '../../app/routes/router';
import { ResponsiveImage } from '../../components/media/ResponsiveImage';
import { applyPageSeo } from '../../lib/seo';

export function AboutPage() {
  useEffect(() => {
    applyPageSeo({
      title: 'About Meridian Table – Editorial Philosophy & Standards',
      description:
        'Learn about Meridian Table’s international culinary journalism, kitchen testing standards, photography craft, and open architecture.',
      path: '/about',
    });
  }, []);

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-8 py-12 space-y-14">
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-12 border-b border-[#e4ded3]">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs uppercase tracking-widest text-[#6e6a63]">About the Publication</p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614] leading-tight">
            Travel the world through the craft of the table.
          </h1>
          <p className="text-base text-[#4a4741] leading-relaxed">
            Meridian Table is an independent international culinary publication dedicated to the
            ingredients, regional techniques, historical lineages, and patient rhythms behind real food.
          </p>
        </div>
        <div className="lg:col-span-6">
          <ResponsiveImage mediaId="hero_sourdough" aspectClassName="aspect-[16/9]" priority />
        </div>
      </header>

      <section id="editorial-standards" className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2.5">
          <h2 className="font-editorial text-2xl font-semibold text-[#171614]">
            Kitchen-Tested Precision
          </h2>
          <p className="text-sm text-[#4a4741] leading-relaxed">
            Every recipe lists exact gram weights alongside practical kitchen measures, distinguishes
            proportional ingredients from fixed pan oils, and marks nutritional values honestly as
            calculated estimates.
          </p>
        </div>

        <div className="space-y-2.5">
          <h2 className="font-editorial text-2xl font-semibold text-[#171614]">
            Respect for Regional Nuance
          </h2>
          <p className="text-sm text-[#4a4741] leading-relaxed">
            No country or continent speaks with one voice. Our World Atlas documents sub-regional
            traditions—from Kansai soft-water broths to West African fire-reduced pepper bases.
          </p>
        </div>

        <div className="space-y-2.5">
          <h2 className="font-editorial text-2xl font-semibold text-[#171614]">
            Photographic Restraint
          </h2>
          <p className="text-sm text-[#4a4741] leading-relaxed">
            We favor natural window illumination, authentic textures, and honest plating delivered in
            modern responsive AVIF and WebP formats for fast reading everywhere.
          </p>
        </div>
      </section>

      <section id="privacy" className="border-t border-[#e4ded3] pt-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-3">
          <h2 className="font-editorial text-2xl font-semibold text-[#171614]">
            Privacy &amp; Local Storage Notice
          </h2>
          <p className="text-sm text-[#4a4741] leading-relaxed">
            In its standalone default configuration, Meridian Table stores bookmarks, reading history,
            and sandbox editorial drafts strictly inside your browser’s local storage without external
            tracking scripts or third-party ad networks.
          </p>
        </div>

        <div id="terms" className="space-y-3">
          <h2 className="font-editorial text-2xl font-semibold text-[#171614]">
            Terms &amp; Open Architecture
          </h2>
          <p className="text-sm text-[#4a4741] leading-relaxed">
            Application source code is released under the MIT License. Editorial contributors retain
            attribution on recipes and essays, and replaceable data providers allow clean connection
            to Supabase or Firebase backends when deploying at scale.
          </p>
          <div className="pt-2">
            <Link to="/contact" className="text-sm font-medium text-[#244032] hover:underline">
              Contact the Editorial Desk →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
