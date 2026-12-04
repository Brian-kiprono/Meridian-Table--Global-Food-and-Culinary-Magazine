import { useEffect, useMemo, useState } from 'react';
import { useMagazine } from '../../app/providers/MagazineProvider';
import { Link } from '../../app/routes/router';
import { ResponsiveImage } from '../../components/media/ResponsiveImage';
import { applyPageSeo } from '../../lib/seo';
import type { StoryCategory } from '../../types/editorial';

const CATEGORIES: Array<'All' | StoryCategory> = [
  'All',
  'Food Culture',
  'Food Science',
  'Culinary History',
  'Traditional Cooking',
  'Ingredients',
];

export function StoriesIndexPage() {
  const { stories } = useMagazine();
  const [selectedCategory, setSelectedCategory] = useState<'All' | StoryCategory>('All');

  useEffect(() => {
    applyPageSeo({
      title: 'Culinary Stories & Essays – Meridian Table',
      description:
        'Long-form international culinary journalism exploring food culture, kitchen science, regional traditions, and ingredient craft.',
      path: '/stories',
    });
  }, []);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return stories;
    return stories.filter((s) => s.category === selectedCategory);
  }, [stories, selectedCategory]);

  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-12">
      <header className="pb-8 border-b border-[#e4ded3]">
        <p className="text-xs uppercase tracking-widest text-[#6e6a63]">Editorial Journalism</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614] mt-2">
          Culinary Stories &amp; Field Dispatches
        </h1>
        <p className="text-base text-[#4a4741] max-w-2xl mt-3 leading-relaxed">
          Essays on grain milling, fermentation physics, regional agricultural history, and the
          quiet details behind great cooking.
        </p>

        <div className="flex flex-wrap gap-2 mt-6" role="group" aria-label="Story categories">
          {CATEGORIES.map((cat) => (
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
      </header>

      {lead && (
        <section className="py-10 border-b border-[#e4ded3] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <Link to={`/stories/${lead.slug}`} className="block group">
              <ResponsiveImage
                mediaId={lead.mediaId}
                priority
                aspectClassName="aspect-[16/10]"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </Link>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs text-[#6e6a63]">
              <span>{lead.category}</span>
              <span aria-hidden="true"> · </span>
              <span>{lead.readingMinutes} min read</span>
              <span aria-hidden="true"> · </span>
              <span>{lead.publishedAt}</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#171614] leading-tight">
              <Link to={`/stories/${lead.slug}`} className="hover:text-[#244032] transition-colors">
                {lead.title}
              </Link>
            </h2>
            <p className="text-base text-[#4a4741] leading-relaxed">{lead.deck}</p>
            <p className="text-xs text-[#6e6a63]">By {lead.authorName}</p>
          </div>
        </section>
      )}

      <section className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-10">
        {rest.map((story) => (
          <article key={story.id} className="group flex flex-col border-b border-[#e4ded3] pb-8">
            <Link to={`/stories/${story.slug}`} className="block mb-4">
              <ResponsiveImage
                mediaId={story.mediaId}
                aspectClassName="aspect-[4/3]"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </Link>
            <div className="text-xs text-[#6e6a63] mb-2">
              <span>{story.category}</span>
              <span aria-hidden="true"> · </span>
              <span>{story.readingMinutes} min read</span>
              <span aria-hidden="true"> · </span>
              <span>Issue No. {story.issueNumber}</span>
            </div>
            <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#171614] leading-snug">
              <Link to={`/stories/${story.slug}`} className="hover:text-[#244032] transition-colors">
                {story.title}
              </Link>
            </h3>
            <p className="text-sm text-[#4a4741] leading-relaxed mt-2 flex-1">{story.deck}</p>
            <p className="text-xs text-[#6e6a63] mt-3">
              By {story.authorName} · {story.publishedAt}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
