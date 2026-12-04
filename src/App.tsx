import { useEffect, useState } from 'react';
import { MagazineProvider } from './app/providers/MagazineProvider';
import { Link, RouterProvider, useRouter } from './app/routes/router';
import { FloatingTimerBar } from './components/feedback/FloatingTimerBar';
import { SiteFooter } from './components/layout/SiteFooter';
import { SiteHeader } from './components/layout/SiteHeader';
import { SearchOverlay } from './components/navigation/SearchOverlay';
import { AboutPage } from './features/about/AboutPage';
import { AccountPage } from './features/account/AccountPage';
import { EditorialDeskPage } from './features/administration/EditorialDeskPage';
import { ChefsPage } from './features/chefs/ChefsPage';
import { ContactPage } from './features/contact/ContactPage';
import { HomePage } from './features/home/HomePage';
import { IngredientsPage } from './features/ingredients/IngredientsPage';
import { IssuesPage } from './features/magazine/IssuesPage';
import { RecipeDetailPage } from './features/recipes/RecipeDetailPage';
import { RecipesLibraryPage } from './features/recipes/RecipesLibraryPage';
import { RegionsAtlasPage } from './features/regions/RegionsAtlasPage';
import { SearchPage } from './features/search/SearchPage';
import { StoriesIndexPage } from './features/stories/StoriesIndexPage';
import { StoryDetailPage } from './features/stories/StoryDetailPage';

function PublicationShell() {
  const { pathname } = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const renderRoute = () => {
    const clean = pathname.replace(/\/+$/, '') || '/';

    if (clean === '/') return <HomePage />;
    if (clean === '/recipes') return <RecipesLibraryPage />;
    if (clean.startsWith('/recipes/')) {
      return <RecipeDetailPage slug={clean.replace('/recipes/', '')} />;
    }
    if (clean === '/stories') return <StoriesIndexPage />;
    if (clean.startsWith('/stories/')) {
      return <StoryDetailPage slug={clean.replace('/stories/', '')} />;
    }
    if (clean === '/regions') return <RegionsAtlasPage />;
    if (clean.startsWith('/regions/')) {
      return <RegionsAtlasPage slug={clean.replace('/regions/', '')} />;
    }
    if (clean === '/ingredients') return <IngredientsPage />;
    if (clean.startsWith('/ingredients/')) {
      return <IngredientsPage slug={clean.replace('/ingredients/', '')} />;
    }
    if (clean === '/chefs') return <ChefsPage />;
    if (clean === '/issues') return <IssuesPage />;
    if (clean === '/search') return <SearchPage />;
    if (clean === '/about') return <AboutPage />;
    if (clean === '/contact') return <ContactPage />;
    if (clean === '/account') return <AccountPage />;
    if (clean === '/editorial-desk') return <EditorialDeskPage />;

    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-4">
        <p className="text-xs uppercase tracking-widest text-[#6e6a63]">404 · Page Not Found</p>
        <h1 className="font-editorial text-4xl font-semibold text-[#171614]">
          This table has not been set.
        </h1>
        <p className="text-sm text-[#4a4741]">
          The requested page does not exist in the current Meridian Table archive.
        </p>
        <Link to="/" className="inline-block px-5 py-2.5 bg-[#171614] text-[#faf8f4] text-sm">
          Return to Front Page
        </Link>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f4] text-[#171614]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#171614] focus:text-[#faf8f4] focus:text-xs"
      >
        Skip to content
      </a>

      <SiteHeader onOpenSearch={() => setSearchOpen(true)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      <main id="main-content" className="flex-1">
        {renderRoute()}
      </main>

      <FloatingTimerBar />
      <SiteFooter />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <MagazineProvider>
        <PublicationShell />
      </MagazineProvider>
    </RouterProvider>
  );
}
