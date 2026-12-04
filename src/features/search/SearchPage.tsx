import { useEffect, useMemo, useState } from 'react';
import { useMagazine } from '../../app/providers/MagazineProvider';
import { Link, useRouter } from '../../app/routes/router';
import { applyPageSeo } from '../../lib/seo';
import {
  searchPublication,
  SUGGESTED_SEARCH_TERMS,
  type SearchResultKind,
} from '../../services/search/searchEngine';

const FILTER_KINDS: Array<{ id: 'all' | SearchResultKind; label: string }> = [
  { id: 'all', label: 'All Results' },
  { id: 'recipe', label: 'Recipes' },
  { id: 'story', label: 'Stories' },
  { id: 'ingredient', label: 'Ingredients' },
  { id: 'region', label: 'Regions' },
  { id: 'chef', label: 'Contributors' },
  { id: 'issue', label: 'Issues' },
];

export function SearchPage() {
  const { search } = useRouter();
  const { recipes, stories, ingredients, regions, chefs, issues } = useMagazine();

  const initialQuery = useMemo(() => new URLSearchParams(search).get('q') ?? '', [search]);
  const [query, setQuery] = useState(initialQuery);
  const [kindFilter, setKindFilter] = useState<'all' | SearchResultKind>('all');

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    applyPageSeo({
      title: query ? `Search: ${query} – Meridian Table` : 'Search Archive – Meridian Table',
      description:
        'Search across Meridian Table recipes, long-form culinary stories, ingredients, global regions, and issues.',
      path: '/search',
    });
  }, [query]);

  const allHits = useMemo(() => {
    return searchPublication(query, { recipes, stories, ingredients, regions, chefs, issues });
  }, [query, recipes, stories, ingredients, regions, chefs, issues]);

  const filteredHits = useMemo(() => {
    if (kindFilter === 'all') return allHits;
    return allHits.filter((h) => h.kind === kindFilter);
  }, [allHits, kindFilter]);

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-8 py-12 space-y-8">
      <header className="space-y-4">
        <p className="text-xs uppercase tracking-widest text-[#6e6a63]">Archive Index</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614]">
          Search the Publication
        </h1>

        <div className="pt-2">
          <label htmlFor="archive-search-input" className="sr-only">
            Search Meridian Table archive
          </label>
          <input
            id="archive-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search recipes, ingredients, regions, or essays..."
            className="w-full bg-[#ffffff] border border-[#d6cebe] px-4 py-3.5 text-base text-[#171614]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {SUGGESTED_SEARCH_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="px-3 py-1 text-xs bg-[#f1ede5] hover:bg-[#e5dfd3] text-[#171614] cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>
      </header>

      {query.trim() && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e4ded3] pb-4">
            <div className="flex flex-wrap gap-1.5">
              {FILTER_KINDS.map((k) => (
                <button
                  key={k.id}
                  type="button"
                  onClick={() => setKindFilter(k.id)}
                  className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                    kindFilter === k.id
                      ? 'bg-[#244032] text-[#faf8f4]'
                      : 'bg-[#f1ede5] text-[#4a4741] hover:bg-[#e5dfd3]'
                  }`}
                >
                  {k.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-[#6e6a63]">{filteredHits.length} results</p>
          </div>

          {filteredHits.length === 0 ? (
            <div className="py-14 text-center border border-[#e4ded3] bg-[#f3efe7]">
              <p className="font-editorial text-2xl text-[#171614]">No matching entries</p>
              <p className="text-sm text-[#4a4741] mt-1">
                Try another ingredient, country, or technique keyword.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#e4ded3]">
              {filteredHits.map((hit) => (
                <li key={`${hit.kind}-${hit.id}`} className="py-5">
                  <div className="text-xs text-[#6e6a63] mb-1">
                    <span className="capitalize">{hit.kind}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{hit.meta}</span>
                  </div>
                  <Link
                    to={hit.href}
                    className="font-editorial text-2xl font-semibold text-[#171614] hover:text-[#244032]"
                  >
                    {hit.title}
                  </Link>
                  <p className="text-sm text-[#4a4741] mt-1">{hit.subtitle}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
