import { BookOpen, Printer } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useMagazine } from '../../app/providers/MagazineProvider';
import { Link } from '../../app/routes/router';
import { ResponsiveImage } from '../../components/media/ResponsiveImage';
import { applyPageSeo } from '../../lib/seo';

export function IssuesPage() {
  const { issues, stories, recipes } = useMagazine();
  const [selectedIssueSlug, setSelectedIssueSlug] = useState(issues[0]?.slug ?? '');

  const activeIssue = issues.find((i) => i.slug === selectedIssueSlug) ?? issues[0];

  useEffect(() => {
    applyPageSeo({
      title: 'Digital Magazine Issues – Meridian Table',
      description:
        'Read curated quarterly digital issues of Meridian Table featuring monographs, seasonal recipes, and printable folio editions.',
      path: '/issues',
    });
  }, []);

  if (!activeIssue) return null;

  const issueStories = stories.filter((s) => activeIssue.featuredStorySlugs.includes(s.slug));
  const issueRecipes = recipes.filter((r) => activeIssue.featuredRecipeSlugs.includes(r.slug));

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-12 space-y-12">
      <header className="pb-8 border-b border-[#e4ded3] flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-[#6e6a63]">Quarterly Monograph Archive</p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614] mt-2">
            Digital Magazine Issues
          </h1>
          <p className="text-base text-[#4a4741] max-w-2xl mt-3 leading-relaxed">
            Each quarterly edition pairs a cohesive thematic lens with long-form essays and tested
            recipes formatted cleanly for both screen reading and print folios.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 px-5 py-3 border border-[#171614] text-xs font-medium text-[#171614] hover:bg-[#171614] hover:text-[#faf8f4] transition-colors cursor-pointer shrink-0"
        >
          <Printer className="w-4 h-4" aria-hidden="true" />
          <span>Print / Save Current Issue Folio</span>
        </button>
      </header>

      {/* Issue Selector Strip */}
      <div className="no-print grid grid-cols-1 md:grid-cols-3 gap-4">
        {issues.map((issue) => {
          const active = issue.slug === activeIssue.slug;
          return (
            <button
              key={issue.slug}
              type="button"
              onClick={() => setSelectedIssueSlug(issue.slug)}
              className={`text-left p-5 border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#171614] text-[#faf8f4] border-[#171614]'
                  : 'bg-[#ffffff] text-[#171614] border-[#e4ded3] hover:bg-[#f3efe7]'
              }`}
            >
              <p className={`text-xs ${active ? 'text-[#c9bfa8]' : 'text-[#6e6a63]'}`}>
                {issue.seasonLabel} · {issue.publicationDate}
              </p>
              <p className="font-editorial text-2xl font-semibold mt-1">{issue.title}</p>
              <p className={`text-xs mt-2 ${active ? 'text-[#d6cebe]' : 'text-[#4a4741]'}`}>
                {issue.theme}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Issue Folio Reader */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4">
        <div className="lg:col-span-5 space-y-4">
          <div className="border border-[#d6cebe] bg-[#ffffff] p-4">
            <ResponsiveImage mediaId={activeIssue.coverMediaId} aspectClassName="aspect-[3/4]" />
            <div className="pt-4 flex items-center justify-between text-xs text-[#6e6a63]">
              <span>{activeIssue.seasonLabel}</span>
              <span>{activeIssue.publicationDate}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4 pb-6 border-b border-[#e4ded3]">
            <p className="text-xs uppercase tracking-widest text-[#9f5b17]">
              Editor’s Note · {activeIssue.theme}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#171614]">
              {activeIssue.title}
            </h2>
            <p className="text-base text-[#2b2926] leading-relaxed">
              {activeIssue.editorialIntro}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#6e6a63]">
              Featured Journalism
            </h3>
            <ul className="divide-y divide-[#e4ded3] border-y border-[#e4ded3]">
              {issueStories.map((story) => (
                <li key={story.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#6e6a63]">
                      {story.category} · {story.readingMinutes} min read
                    </p>
                    <Link
                      to={`/stories/${story.slug}`}
                      className="font-editorial text-2xl font-semibold text-[#171614] hover:text-[#244032]"
                    >
                      {story.title}
                    </Link>
                  </div>
                  <Link
                    to={`/stories/${story.slug}`}
                    className="no-print text-xs font-medium text-[#244032] hover:underline whitespace-nowrap inline-flex items-center gap-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> Read
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#6e6a63]">
              Issue Recipe Table
            </h3>
            <ul className="divide-y divide-[#e4ded3] border-y border-[#e4ded3]">
              {issueRecipes.map((rec) => (
                <li key={rec.id} className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#6e6a63]">
                      {rec.cuisine} · {rec.totalMinutes} min · {rec.difficulty}
                    </p>
                    <Link
                      to={`/recipes/${rec.slug}`}
                      className="font-editorial text-2xl font-semibold text-[#171614] hover:text-[#244032]"
                    >
                      {rec.title}
                    </Link>
                  </div>
                  <Link
                    to={`/recipes/${rec.slug}`}
                    className="no-print text-xs font-medium text-[#244032] hover:underline whitespace-nowrap"
                  >
                    Cook →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
