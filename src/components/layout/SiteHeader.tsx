import { Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useRouter } from '../../app/routes/router';

interface SiteHeaderProps {
  onOpenSearch: () => void;
}

const PRIMARY_NAV = [
  { label: 'Recipes', to: '/recipes' },
  { label: 'Stories', to: '/stories' },
  { label: 'World Atlas', to: '/regions' },
  { label: 'Ingredients', to: '/ingredients' },
  { label: 'Issues', to: '/issues' },
];

export function SiteHeader({ onOpenSearch }: SiteHeaderProps) {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#faf8f4]/95 backdrop-blur-sm border-b border-[#e4ded3]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="font-editorial text-2xl sm:text-[26px] font-semibold tracking-tight text-[#171614] whitespace-nowrap shrink-0"
        >
          Meridian Table
        </Link>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {PRIMARY_NAV.map((item) => {
            const active = pathname === item.to || (item.to !== '/' && pathname.startsWith(`${item.to}/`));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 ${
                  active
                    ? 'text-[#171614] border-[#244032]'
                    : 'text-[#4a4741] border-transparent hover:text-[#171614] hover:border-[#b8b0a2]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (Search) + Mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wide text-[#faf8f4] bg-[#244032] hover:bg-[#1b3126] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Open publication search"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2.5 text-[#171614] border border-[#e4ded3] hover:bg-[#f1ede5] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-[#e4ded3] bg-[#faf8f4] px-4 py-5 space-y-1"
        >
          {[
            ...PRIMARY_NAV,
            { label: 'Chefs & Contributors', to: '/chefs' },
            { label: 'About', to: '/about' },
            { label: 'Contact & Pitch', to: '/contact' },
            { label: 'Reader Account', to: '/account' },
            { label: 'Editorial Desk', to: '/editorial-desk' },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 text-base font-medium text-[#171614] hover:bg-[#f1ede5] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
