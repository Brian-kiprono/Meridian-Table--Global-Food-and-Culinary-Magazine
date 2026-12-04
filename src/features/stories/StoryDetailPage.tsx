import { Bookmark, Share2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useMagazine } from '../../app/providers/MagazineProvider';
import { Link } from '../../app/routes/router';
import { ResponsiveImage } from '../../components/media/ResponsiveImage';
import { MEDIA_ASSETS } from '../../lib/mediaAssets';
import { applyPageSeo, buildStoryJsonLd } from '../../lib/seo';

export function StoryDetailPage({ slug }: { slug: string }) {
  const { stories, recipes, isStoryBookmarked, toggleBookmarkStory, recordVisit } = useMagazine();
  const story = useMemo(() => stories.find((s) => s.slug === slug), [stories, slug]);

  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const storySlug = story?.slug;

  useEffect(() => {
    if (!story) return;
    recordVisit('story', story.slug, story.title);

    const media = MEDIA_ASSETS[story.mediaId];
    applyPageSeo({
      title: `${story.title} – Meridian Table`,
      description: story.deck,
      path: `/stories/${story.slug}`,
      ogType: 'article',
      imageSrc: media?.fallbackSrc,
      structuredData: buildStoryJsonLd(story),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storySlug]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!story) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-editorial text-4xl font-semibold">Story Not Found</h1>
        <Link to="/stories" className="inline-block px-5 py-2.5 bg-[#171614] text-[#faf8f4] text-sm">
          Return to Stories
        </Link>
      </div>
    );
  }

  const bookmarked = isStoryBookmarked(story.slug);
  const relatedStories = stories.filter((s) => story.relatedStorySlugs.includes(s.slug));
  const relatedRecipes = recipes.filter((r) => story.relatedRecipeSlugs.includes(r.slug));

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: story.title, text: story.deck, url });
        return;
      } catch {
        // fallback
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="pb-16">
      {/* Reading Progress Indicator */}
      <div className="no-print fixed top-16 left-0 right-0 h-[2px] z-30 bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#244032] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Article Header */}
      <header className="max-w-[960px] mx-auto px-4 sm:px-8 pt-10 pb-8 text-center space-y-5">
        <div className="text-xs uppercase tracking-widest text-[#6e6a63]">
          <span>{story.category}</span>
          <span aria-hidden="true"> · </span>
          <span>Issue No. {story.issueNumber}</span>
          <span aria-hidden="true"> · </span>
          <span>{story.readingMinutes} min read</span>
        </div>

        <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#171614] leading-[1.06] text-balance">
          {story.title}
        </h1>

        <p className="text-lg sm:text-xl text-[#4a4741] leading-relaxed max-w-2xl mx-auto">
          {story.subtitle}
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-[#6e6a63]">
          <span>By {story.authorName}</span>
          <span aria-hidden="true">·</span>
          <span>Published {story.publishedAt}</span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => toggleBookmarkStory(story.slug)}
            className="inline-flex items-center gap-1.5 text-[#171614] hover:text-[#244032] cursor-pointer"
          >
            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{bookmarked ? 'Saved' : 'Save Story'}</span>
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-[#171614] hover:text-[#244032] cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{copied ? 'Link Copied' : 'Share'}</span>
          </button>
        </div>
      </header>

      {/* Main Feature Plate */}
      <div className="max-w-[1160px] mx-auto px-4 sm:px-8 pb-12">
        <ResponsiveImage
          mediaId={story.mediaId}
          priority
          sizes="(max-width: 1160px) 100vw, 1160px"
          aspectClassName="aspect-[16/9]"
        />
        {MEDIA_ASSETS[story.mediaId]?.caption && (
          <p className="text-xs font-editorial italic text-[#6e6a63] mt-2.5">
            {MEDIA_ASSETS[story.mediaId]!.caption}
          </p>
        )}
      </div>

      {/* Long-form Reading Column (65-75ch) */}
      <div className="max-w-[720px] mx-auto px-4 sm:px-6 space-y-10">
        {story.sections.map((section, sIdx) => (
          <section key={section.heading ?? sIdx} className="space-y-6">
            {section.heading && (
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#171614] pt-2">
                {section.heading}
              </h2>
            )}

            {section.paragraphs.map((para, pIdx) => (
              <p
                key={pIdx}
                className={`text-base sm:text-[17px] text-[#2b2926] leading-[1.8] ${
                  sIdx === 0 && pIdx === 0
                    ? 'first-letter:font-editorial first-letter:text-5xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#171614]'
                    : ''
                }`}
              >
                {para}
              </p>
            ))}

            {section.pullQuote && (
              <blockquote className="my-8 py-6 border-y border-[#d6cebe] text-center">
                <p className="font-editorial italic text-2xl sm:text-3xl text-[#171614] leading-snug">
                  “{section.pullQuote}”
                </p>
              </blockquote>
            )}

            {section.figure && (
              <figure className="my-8">
                <ResponsiveImage
                  mediaId={section.figure.mediaId}
                  aspectClassName="aspect-[4/3]"
                />
                <figcaption className="text-xs font-editorial italic text-[#6e6a63] mt-2.5">
                  {section.figure.figureNumber} — {section.figure.caption}
                </figcaption>
              </figure>
            )}
          </section>
        ))}

        {/* Editorial Footnotes */}
        {story.footnotes.length > 0 && (
          <aside className="pt-8 border-t border-[#e4ded3] space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#6e6a63]">
              Notes &amp; Technical References
            </h3>
            <ul className="space-y-1.5 text-xs text-[#4a4741] leading-relaxed">
              {story.footnotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </aside>
        )}

        {/* Companion Recipes & Stories */}
        {(relatedRecipes.length > 0 || relatedStories.length > 0) && (
          <section className="pt-10 border-t border-[#e4ded3] space-y-6">
            {relatedRecipes.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#6e6a63]">
                  Companion Test Kitchen Recipe
                </h3>
                {relatedRecipes.map((rec) => (
                  <Link
                    key={rec.id}
                    to={`/recipes/${rec.slug}`}
                    className="block border border-[#e4ded3] bg-[#f3efe7] hover:bg-[#ebe5da] p-5 transition-colors"
                  >
                    <p className="text-xs text-[#6e6a63]">{rec.cuisine} · {rec.totalMinutes} min</p>
                    <p className="font-editorial text-2xl font-semibold text-[#171614] mt-1">
                      {rec.title} →
                    </p>
                  </Link>
                ))}
              </div>
            )}

            {relatedStories.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#6e6a63]">
                  Continue Reading
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedStories.map((rel) => (
                    <Link
                      key={rel.id}
                      to={`/stories/${rel.slug}`}
                      className="border border-[#e4ded3] bg-[#ffffff] hover:bg-[#f3efe7] p-4 transition-colors"
                    >
                      <p className="text-xs text-[#6e6a63]">{rel.category} · {rel.readingMinutes} min</p>
                      <p className="font-editorial text-xl font-semibold text-[#171614] mt-1">
                        {rel.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </article>
  );
}
