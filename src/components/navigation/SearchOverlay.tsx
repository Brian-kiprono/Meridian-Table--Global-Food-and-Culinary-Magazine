import { ArrowRight, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useMagazine } from '../../app/providers/MagazineProvider';
import { Link } from '../../app/routes/router';
import { searchPublication, SUGGESTED_SEARCH_TERMS } from '../../services/search/searchEngine';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

const KIND_LABELS: Record<string, string> = {
  recipe: 'Recipe',
  story: 'Editorial Story',
  ingredient: 'Ingredient',
  region: 'World Atlas',
  chef: 'Contributor',
  issue: 'Issue',
};

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const { recipes, stories, ingredients, regions, chefs, issues } = useMagazine();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const timeout = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchPublication(query, { recipes, stories, ingredients, regions, chefs, issues }).slice(0, 12);
  }, [query, recipes, stories, ingredients, regions, chefs, issues]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#171614]/55 backdrop-blur-xs flex items-start justify-center pt-12 sm:pt-20 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search Meridian Table"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#faf8f4] border border-[#d6cebe] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#e4ded3]">
          <Search className="w-5 h-5 text-[#6e6a63] shrink-0" aria-hidden="true" />
          <label htmlFor="global-search-input" className="sr-only">
            Search recipes, stories, ingredients, or regions
          </label>
          <input
            ref={inputRef}
            id="global-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search recipes, stories, ingredients, regions, or contributors..."
            className="flex-1 bg-transparent text-base text-[#171614] placeholder:text-[#8c867c] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#6e6a63] hover:text-[#171614] cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-6">
          {!query.trim() ? (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#6e6a63] mb-3">
                  Suggested Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_SEARCH_TERMS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="px-3.5 py-1.5 text-sm bg-[#f1ede5] hover:bg-[#e5dfd3] text-[#171614] transition-colors cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#e4ded3] pt-5 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                <Link to="/chefs" onClick={onClose} className="text-[#4a4741] hover:text-[#244032]">
                  Chefs &amp; Contributors →
                </Link>
                <Link to="/account" onClick={onClose} className="text-[#4a4741] hover:text-[#244032]">
                  Saved &amp; Reader Account →
                </Link>
                <Link to="/contact" onClick={onClose} className="text-[#4a4741] hover:text-[#244032]">
                  Contact &amp; Submissions →
                </Link>
                <Link to="/about" onClick={onClose} className="text-[#4a4741] hover:text-[#244032]">
                  About the Publication →
                </Link>
                <Link to="/editorial-desk" onClick={onClose} className="text-[#4a4741] hover:text-[#244032]">
                  Editorial Desk →
                </Link>
                <Link to="/search" onClick={onClose} className="text-[#4a4741] hover:text-[#244032]">
                  Full Archive Search →
                </Link>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="font-editorial text-2xl text-[#171614]">No matching entries found</p>
              <p className="text-sm text-[#6e6a63]">
                Try searching by ingredient (saffron, kombu), region (West Africa, Kyoto), or dish style.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-[#6e6a63]">
                <span>{results.length} matching entries</span>
                <Link
                  to={`/search?q=${encodeURIComponent(query)}`}
                  onClick={onClose}
                  className="text-[#244032] font-medium hover:underline inline-flex items-center gap-1"
                >
                  Open full search view <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <ul className="divide-y divide-[#e4ded3]">
                {results.map((hit) => (
                  <li key={`${hit.kind}-${hit.id}`}>
                    <Link
                      to={hit.href}
                      onClick={onClose}
                      className="block py-3.5 hover:bg-[#f3efe7] px-2 -mx-2 transition-colors"
                    >
                      <div className="text-xs text-[#6e6a63] mb-1">
                        <span>{KIND_LABELS[hit.kind] ?? hit.kind}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{hit.meta}</span>
                      </div>
                      <p className="font-editorial text-xl font-semibold text-[#171614] leading-snug">
                        {hit.title}
                      </p>
                      <p className="text-sm text-[#4a4741] line-clamp-1 mt-0.5">{hit.subtitle}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
