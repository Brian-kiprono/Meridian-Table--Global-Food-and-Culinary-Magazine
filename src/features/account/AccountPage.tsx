import { ShieldAlert, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useMagazine } from '../../app/providers/MagazineProvider';
import { Link } from '../../app/routes/router';
import { applyPageSeo } from '../../lib/seo';
import { SandboxAuthSchema } from '../../schemas/editorial';
import type { UserRole } from '../../types/editorial';

export function AccountPage() {
  const {
    user,
    authConfig,
    signInSandbox,
    signOut,
    updateRoleSandbox,
    localBookmarks,
    recipes,
    stories,
  } = useMagazine();

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('reader');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    applyPageSeo({
      title: 'Reader Account & Saved Archive – Meridian Table',
      description: 'Manage your saved recipes, reading history, and local reader session.',
      path: '/account',
    });
  }, []);

  const savedRecipes = recipes.filter((r) => localBookmarks.recipes.includes(r.slug));
  const savedStories = stories.filter((s) => localBookmarks.stories.includes(s.slug));

  const handleSandboxSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = SandboxAuthSchema.safeParse({ displayName, email, role });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Check account fields.');
      return;
    }
    setError(null);
    signInSandbox(parsed.data);
  };

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-8 py-12 space-y-10">
      <header className="pb-8 border-b border-[#e4ded3] space-y-3">
        <p className="text-xs uppercase tracking-widest text-[#6e6a63]">Reader Workspace</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614]">
          Reader Account &amp; Saved Archive
        </h1>
      </header>

      {/* Honest Authentication Architecture Banner */}
      <div
        role="note"
        className="border border-[#d6cebe] bg-[#f3efe7] p-5 flex items-start gap-3.5 text-sm text-[#171614]"
      >
        <ShieldAlert className="w-5 h-5 text-[#9f5b17] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-semibold">{authConfig.providerLabel}</p>
          <p className="text-xs text-[#4a4741] leading-relaxed">{authConfig.notice}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Session Card */}
        <section className="lg:col-span-5 border border-[#e4ded3] bg-[#ffffff] p-6 space-y-5 h-fit">
          {!user ? (
            <form onSubmit={handleSandboxSignIn} className="space-y-4" noValidate>
              <div className="flex items-center gap-2 text-[#171614]">
                <User className="w-4 h-4" aria-hidden="true" />
                <h2 className="font-editorial text-2xl font-semibold">Start Local Reader Profile</h2>
              </div>
              <p className="text-xs text-[#4a4741] leading-relaxed">
                Creates a passwordless local browser profile to test saved collections, reading history,
                and role-based access views.
              </p>

              <div>
                <label htmlFor="sandbox-name" className="block text-xs font-medium mb-1">
                  Display Name
                </label>
                <input
                  id="sandbox-name"
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Elena Vance"
                  className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label htmlFor="sandbox-email" className="block text-xs font-medium mb-1">
                  Email Address
                </label>
                <input
                  id="sandbox-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@example.com"
                  className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label htmlFor="sandbox-role" className="block text-xs font-medium mb-1">
                  Sandbox Role (Development Testing Only)
                </label>
                <select
                  id="sandbox-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                >
                  <option value="reader">Reader</option>
                  <option value="contributor">Contributor (Draft Access)</option>
                  <option value="editor">Editor (Editorial Desk Access)</option>
                  <option value="administrator">Administrator (Full Sandbox CMS)</option>
                </select>
              </div>

              {error && <p className="text-xs text-[#9a2e1a]">{error}</p>}

              <button
                type="submit"
                className="w-full py-2.5 bg-[#244032] text-[#faf8f4] text-sm font-medium hover:bg-[#1b3126] transition-colors cursor-pointer"
              >
                Activate Local Reader Profile
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#6e6a63]">
                  Active Local Sandbox Session
                </p>
                <h2 className="font-editorial text-3xl font-semibold text-[#171614] mt-1">
                  {user.displayName}
                </h2>
                <p className="text-xs text-[#4a4741] mt-0.5">{user.email}</p>
              </div>

              <div className="pt-4 border-t border-[#e4ded3] space-y-2">
                <label htmlFor="active-role-select" className="block text-xs font-medium text-[#171614]">
                  Switch Sandbox Role
                </label>
                <select
                  id="active-role-select"
                  value={user.role}
                  onChange={(e) => updateRoleSandbox(e.target.value as UserRole)}
                  className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                >
                  <option value="reader">Reader</option>
                  <option value="contributor">Contributor</option>
                  <option value="editor">Editor</option>
                  <option value="administrator">Administrator</option>
                </select>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {user.role !== 'reader' && (
                  <Link
                    to="/editorial-desk"
                    className="px-4 py-2 bg-[#244032] text-[#faf8f4] text-xs font-medium"
                  >
                    Open Editorial Desk
                  </Link>
                )}
                <button
                  type="button"
                  onClick={signOut}
                  className="px-4 py-2 border border-[#d6cebe] text-xs font-medium text-[#171614] hover:bg-[#f3efe7] cursor-pointer"
                >
                  Sign Out of Sandbox
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Saved Recipes, Saved Stories, and History */}
        <section className="lg:col-span-7 space-y-8">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#171614] pb-3 border-b border-[#e4ded3]">
              Saved Recipes ({savedRecipes.length})
            </h2>
            {savedRecipes.length === 0 ? (
              <p className="text-sm text-[#6e6a63] py-4">
                No recipes bookmarked yet. Click “Save Recipe” on any dish to store it here.
              </p>
            ) : (
              <ul className="divide-y divide-[#e4ded3]">
                {savedRecipes.map((rec) => (
                  <li key={rec.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <Link
                        to={`/recipes/${rec.slug}`}
                        className="font-editorial text-xl font-semibold text-[#171614] hover:text-[#244032]"
                      >
                        {rec.title}
                      </Link>
                      <p className="text-xs text-[#6e6a63]">
                        {rec.cuisine} · {rec.totalMinutes} min
                      </p>
                    </div>
                    <Link to={`/recipes/${rec.slug}`} className="text-xs text-[#244032] hover:underline">
                      Open →
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#171614] pb-3 border-b border-[#e4ded3]">
              Saved Stories ({savedStories.length})
            </h2>
            {savedStories.length === 0 ? (
              <p className="text-sm text-[#6e6a63] py-4">
                No stories saved yet. Bookmark any editorial essay while reading.
              </p>
            ) : (
              <ul className="divide-y divide-[#e4ded3]">
                {savedStories.map((st) => (
                  <li key={st.id} className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <Link
                        to={`/stories/${st.slug}`}
                        className="font-editorial text-xl font-semibold text-[#171614] hover:text-[#244032]"
                      >
                        {st.title}
                      </Link>
                      <p className="text-xs text-[#6e6a63]">
                        {st.category} · {st.readingMinutes} min read
                      </p>
                    </div>
                    <Link to={`/stories/${st.slug}`} className="text-xs text-[#244032] hover:underline">
                      Read →
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {user && user.readingHistory.length > 0 && (
            <div>
              <h2 className="font-editorial text-2xl font-semibold text-[#171614] pb-3 border-b border-[#e4ded3]">
                Recent Reading History
              </h2>
              <ul className="divide-y divide-[#e4ded3]">
                {user.readingHistory.slice(0, 6).map((item) => (
                  <li key={`${item.type}-${item.slug}`} className="py-3 flex items-center justify-between text-sm">
                    <Link
                      to={item.type === 'recipe' ? `/recipes/${item.slug}` : `/stories/${item.slug}`}
                      className="text-[#171614] hover:text-[#244032]"
                    >
                      {item.title}
                    </Link>
                    <span className="text-xs text-[#6e6a63] capitalize">{item.type}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
