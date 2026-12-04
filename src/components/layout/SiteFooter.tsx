import { useState } from 'react';
import { Link } from '../../app/routes/router';
import { useMagazine } from '../../app/providers/MagazineProvider';
import { NewsletterSchema } from '../../schemas/editorial';

export function SiteFooter() {
  const { subscribeNewsletter, isNewsletterSubscribed } = useMagazine();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = NewsletterSchema.safeParse({ email, frequency: 'weekly-dispatch' });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Enter a valid email address.');
      return;
    }
    setError(null);
    subscribeNewsletter(parsed.data.email);
    setSubmitted(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-[#e4ded3] bg-[#f3efe7] text-[#171614] mt-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#dfd7c9]">
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="font-editorial text-3xl font-semibold tracking-tight block">
              Meridian Table
            </Link>
            <p className="text-sm text-[#4a4741] leading-relaxed max-w-sm">
              An independent international culinary journal documenting regional cooking traditions,
              ingredient provenance, food science, and tested home recipes across continents.
            </p>
            <p className="text-xs text-[#6e6a63]">
              Published quarterly · Digital Archive &amp; Field Dispatches
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#6e6a63]">
              Publication
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/stories" className="hover:text-[#244032] transition-colors">Culinary Stories</Link></li>
              <li><Link to="/recipes" className="hover:text-[#244032] transition-colors">Recipe Library</Link></li>
              <li><Link to="/issues" className="hover:text-[#244032] transition-colors">Digital Issues</Link></li>
              <li><Link to="/ingredients" className="hover:text-[#244032] transition-colors">Ingredients</Link></li>
              <li><Link to="/chefs" className="hover:text-[#244032] transition-colors">Contributors</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#6e6a63]">
              Global Atlas
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/regions/africa" className="hover:text-[#244032] transition-colors">Africa</Link></li>
              <li><Link to="/regions/europe" className="hover:text-[#244032] transition-colors">Europe</Link></li>
              <li><Link to="/regions/asia" className="hover:text-[#244032] transition-colors">Asia</Link></li>
              <li><Link to="/regions/middle-east" className="hover:text-[#244032] transition-colors">Middle East</Link></li>
              <li><Link to="/regions/south-america" className="hover:text-[#244032] transition-colors">South America</Link></li>
              <li><Link to="/regions/north-america" className="hover:text-[#244032] transition-colors">North America</Link></li>
              <li><Link to="/regions/oceania" className="hover:text-[#244032] transition-colors">Oceania</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#6e6a63]">
              Sunday Dispatch
            </h3>
            <p className="text-sm text-[#4a4741] leading-relaxed">
              Receive seasonal cooking notes, regional field reports, and newly tested recipes.
            </p>
            <form onSubmit={handleSubmit} className="space-y-2 pt-1" noValidate>
              <div className="flex gap-2">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="reader@domain.com"
                  className="flex-1 min-w-0 bg-[#faf8f4] border border-[#d6cebe] px-3.5 py-2.5 text-sm text-[#171614] placeholder:text-[#8c867c]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-[#171614] text-[#faf8f4] text-xs font-medium hover:bg-[#244032] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Subscribe
                </button>
              </div>
              {error && <p className="text-xs text-[#9a2e1a]">{error}</p>}
              {(submitted || isNewsletterSubscribed) && !error && (
                <p className="text-xs text-[#244032]">
                  {submitted
                    ? 'Saved to your local reader dispatch list. Connect an email provider to sync remote delivery.'
                    : 'Subscribed locally to Sunday Dispatch.'}
                </p>
              )}
            </form>
            <div className="pt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#6e6a63]">
              <Link to="/about" className="hover:text-[#171614] underline underline-offset-4">About</Link>
              <Link to="/contact" className="hover:text-[#171614] underline underline-offset-4">Contact &amp; Submissions</Link>
              <Link to="/account" className="hover:text-[#171614] underline underline-offset-4">Reader Account</Link>
              <Link to="/editorial-desk" className="hover:text-[#171614] underline underline-offset-4">Editorial Desk</Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6e6a63]">
          <p>© 2026 Meridian Table. Open-source editorial platform (MIT License).</p>
          <div className="flex flex-wrap gap-6">
            <Link to="/about#editorial-standards" className="hover:text-[#171614]">Editorial Standards</Link>
            <Link to="/about#privacy" className="hover:text-[#171614]">Privacy &amp; Data Notice</Link>
            <Link to="/about#terms" className="hover:text-[#171614]">Terms of Use</Link>
            <a href="/sitemap.xml" className="hover:text-[#171614]">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
