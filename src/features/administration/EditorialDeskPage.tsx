import { Lock, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useMagazine } from '../../app/providers/MagazineProvider';
import { Link } from '../../app/routes/router';
import { applyPageSeo } from '../../lib/seo';
import { EditorialDraftRecipeSchema, EditorialDraftStorySchema } from '../../schemas/editorial';
import { mediaStorageProvider } from '../../services/storage/mediaStorage';
import type { ContentStatus, Recipe, RegionSlug, Story, StoryCategory } from '../../types/editorial';

const STATUS_OPTIONS: ContentStatus[] = ['draft', 'in_review', 'scheduled', 'published', 'archived'];

export function EditorialDeskPage() {
  const {
    user,
    authConfig,
    allRecipesIncludingDrafts,
    allStoriesIncludingDrafts,
    saveRecipeDraft,
    saveStoryDraft,
    updateContentStatus,
    deleteSandboxDraft,
  } = useMagazine();

  const [tab, setTab] = useState<'recipes' | 'stories'>('recipes');
  const [formError, setFormError] = useState<string | null>(null);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  // New Recipe Draft fields
  const [recTitle, setRecTitle] = useState('');
  const [recSubtitle, setRecSubtitle] = useState('');
  const [recCuisine, setRecCuisine] = useState('');
  const [recRegion, setRecRegion] = useState<RegionSlug>('europe');
  const [recPrep, setRecPrep] = useState(20);
  const [recCook, setRecCook] = useState(30);
  const [recServings, setRecServings] = useState(4);
  const [recStatus, setRecStatus] = useState<ContentStatus>('draft');

  // New Story Draft fields
  const [stTitle, setStTitle] = useState('');
  const [stSubtitle, setStSubtitle] = useState('');
  const [stCategory, setStCategory] = useState<StoryCategory>('Food Culture');
  const [stRegion, setStRegion] = useState<RegionSlug>('asia');
  const [stMinutes, setStMinutes] = useState(6);
  const [stLead, setStLead] = useState('');
  const [stStatus, setStStatus] = useState<ContentStatus>('draft');

  useEffect(() => {
    applyPageSeo({
      title: 'Editorial Desk (Sandbox CMS) – Meridian Table',
      description: 'Role-protected editorial workflow and draft management foundation.',
      path: '/editorial-desk',
    });
  }, []);

  const hasEditorialAccess =
    user !== null &&
    (user.role === 'contributor' || user.role === 'editor' || user.role === 'administrator');
  const canPublish = user?.role === 'editor' || user?.role === 'administrator';

  if (!hasEditorialAccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-8 py-20 text-center space-y-5">
        <div className="w-12 h-12 mx-auto bg-[#f3efe7] border border-[#d6cebe] flex items-center justify-center">
          <Lock className="w-5 h-5 text-[#171614]" aria-hidden="true" />
        </div>
        <h1 className="font-editorial text-4xl font-semibold text-[#171614]">
          Editorial Desk Access Restricted
        </h1>
        <p className="text-sm text-[#4a4741] leading-relaxed">
          Editorial workflow controls are hidden from public visitors and reader accounts. In
          production, permissions are enforced server-side via Firestore Security Rules or Supabase
          Row Level Security. To evaluate the local sandbox CMS, activate a Contributor, Editor, or
          Administrator sandbox role in your Reader Account.
        </p>
        <Link
          to="/account"
          className="inline-block px-5 py-2.5 bg-[#244032] text-[#faf8f4] text-sm font-medium"
        >
          Manage Sandbox Role in Account
        </Link>
      </div>
    );
  }

  const handleImageCheck = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const check = mediaStorageProvider.validateImageFile(file);
    if (!check.valid) {
      setUploadNotice(check.error ?? 'Invalid file.');
    } else {
      setUploadNotice(
        `Validated "${file.name}" (${Math.round(file.size / 1024)} KB, ${file.type}) for object storage upload.`,
      );
    }
  };

  const handleCreateRecipeDraft = (e: React.FormEvent) => {
    e.preventDefault();
    const effectiveStatus = canPublish ? recStatus : 'draft';
    const parsed = EditorialDraftRecipeSchema.safeParse({
      title: recTitle,
      subtitle: recSubtitle,
      cuisine: recCuisine,
      regionSlug: recRegion,
      prepMinutes: Number(recPrep),
      cookMinutes: Number(recCook),
      defaultServings: Number(recServings),
      status: effectiveStatus,
    });

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? 'Invalid recipe fields.');
      return;
    }

    setFormError(null);
    const slug = parsed.data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const newRecipe: Recipe = {
      id: `sandbox-rec-${Date.now()}`,
      slug: `${slug}-${Date.now().toString().slice(-4)}`,
      title: parsed.data.title,
      subtitle: parsed.data.subtitle,
      intro: parsed.data.subtitle,
      authorId: user.id,
      authorName: `${user.displayName} (Local Sandbox Draft)`,
      cuisine: parsed.data.cuisine,
      regionSlug: parsed.data.regionSlug,
      categories: ['Dinner'],
      dietaryTags: [],
      prepMinutes: parsed.data.prepMinutes,
      cookMinutes: parsed.data.cookMinutes,
      totalMinutes: parsed.data.prepMinutes + parsed.data.cookMinutes,
      difficulty: 'Intermediate',
      defaultServings: parsed.data.defaultServings,
      servingsUnit: 'servings',
      mediaId: 'chanterelle_tagliatelle',
      publishedAt: new Date().toISOString().slice(0, 10),
      issueNumber: 14,
      status: parsed.data.status,
      weeklyViews: 1,
      equipment: ['Heavy skillet or saucepan'],
      ingredients: [
        { id: 'draft-1', name: 'Primary seasonal ingredient', amount: 400, unit: 'g', scaleMode: 'linear' },
        { id: 'draft-2', name: 'Sea salt', amount: null, unit: '', scaleMode: 'to-taste' },
      ],
      steps: [
        {
          stepNumber: 1,
          title: 'Prepare and cook',
          instruction: 'Created in local editorial sandbox. Expand steps prior to publication.',
        },
      ],
      cookingTips: ['Verify ingredient scaling before moving status to Published.'],
      substitutions: [],
      storageInstructions: 'Refrigerate leftovers cleanly up to 3 days.',
      allergens: ['Verify allergens before publishing'],
      nutrition: {
        basis: 'estimated',
        caloriesPerServing: 320,
        proteinGrams: 10,
        carbsGrams: 35,
        fatGrams: 14,
        note: 'Placeholder sandbox estimate pending test-kitchen audit.',
      },
      relatedRecipeSlugs: [],
    };

    saveRecipeDraft(newRecipe);
    setRecTitle('');
    setRecSubtitle('');
    setRecCuisine('');
  };

  const handleCreateStoryDraft = (e: React.FormEvent) => {
    e.preventDefault();
    const effectiveStatus = canPublish ? stStatus : 'draft';
    const parsed = EditorialDraftStorySchema.safeParse({
      title: stTitle,
      subtitle: stSubtitle,
      category: stCategory,
      regionSlug: stRegion,
      readingMinutes: Number(stMinutes),
      leadParagraph: stLead,
      status: effectiveStatus,
    });

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? 'Invalid story fields.');
      return;
    }

    setFormError(null);
    const slug = parsed.data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const newStory: Story = {
      id: `sandbox-st-${Date.now()}`,
      slug: `${slug}-${Date.now().toString().slice(-4)}`,
      title: parsed.data.title,
      subtitle: parsed.data.subtitle,
      deck: parsed.data.subtitle,
      category: parsed.data.category,
      regionSlug: parsed.data.regionSlug,
      authorId: user.id,
      authorName: `${user.displayName} (Sandbox)`,
      publishedAt: new Date().toISOString().slice(0, 10),
      readingMinutes: parsed.data.readingMinutes,
      issueNumber: 14,
      mediaId: 'kyoto_dashi',
      featured: false,
      status: parsed.data.status,
      weeklyViews: 1,
      sections: [{ paragraphs: [parsed.data.leadParagraph] }],
      footnotes: [],
      relatedStorySlugs: [],
      relatedRecipeSlugs: [],
    };

    saveStoryDraft(newStory);
    setStTitle('');
    setStSubtitle('');
    setStLead('');
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-12 space-y-10">
      <header className="pb-6 border-b border-[#e4ded3] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6e6a63]">
              {authConfig.isProductionAuthConfigured
                ? 'Editorial Management'
                : 'Local Development Sandbox CMS'}
            </p>
            <h1 className="font-editorial text-4xl font-semibold text-[#171614] mt-1">
              Editorial Desk
            </h1>
          </div>
          <div className="text-xs text-[#4a4741]">
            Signed in as <strong className="text-[#171614]">{user.displayName}</strong> · Role:{' '}
            <span className="capitalize font-medium text-[#244032]">{user.role}</span>
          </div>
        </div>

        <div className="bg-[#f3efe7] border border-[#d6cebe] p-4 text-xs text-[#4a4741] flex items-start gap-3">
          <ShieldCheck className="w-4 h-4 text-[#244032] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong>Development Sandbox Notice:</strong> Drafts and status transitions created here
            persist only in your browser’s local storage for editorial prototyping. Production
            publishing enforces role checks at the database layer (Supabase RLS or Firestore Rules).
          </p>
        </div>
      </header>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('recipes')}
          className={`px-4 py-2 text-xs font-medium cursor-pointer ${
            tab === 'recipes' ? 'bg-[#171614] text-[#faf8f4]' : 'bg-[#f1ede5] text-[#171614]'
          }`}
        >
          Manage Recipes ({allRecipesIncludingDrafts.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('stories')}
          className={`px-4 py-2 text-xs font-medium cursor-pointer ${
            tab === 'stories' ? 'bg-[#171614] text-[#faf8f4]' : 'bg-[#f1ede5] text-[#171614]'
          }`}
        >
          Manage Stories ({allStoriesIncludingDrafts.length})
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Creation Form */}
        <section className="lg:col-span-5 border border-[#e4ded3] bg-[#ffffff] p-6 space-y-5 h-fit">
          <h2 className="font-editorial text-2xl font-semibold text-[#171614] flex items-center gap-2">
            <Plus className="w-4 h-4" />
            <span>{tab === 'recipes' ? 'New Recipe Draft' : 'New Story Draft'}</span>
          </h2>

          {tab === 'recipes' ? (
            <form onSubmit={handleCreateRecipeDraft} className="space-y-3.5" noValidate>
              <div>
                <label htmlFor="cms-rec-title" className="block text-xs font-medium mb-1">Title</label>
                <input
                  id="cms-rec-title"
                  value={recTitle}
                  onChange={(e) => setRecTitle(e.target.value)}
                  className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="cms-rec-sub" className="block text-xs font-medium mb-1">Subtitle</label>
                <input
                  id="cms-rec-sub"
                  value={recSubtitle}
                  onChange={(e) => setRecSubtitle(e.target.value)}
                  className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cms-rec-cuisine" className="block text-xs font-medium mb-1">Cuisine</label>
                  <input
                    id="cms-rec-cuisine"
                    value={recCuisine}
                    onChange={(e) => setRecCuisine(e.target.value)}
                    placeholder="e.g., Moroccan"
                    className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="cms-rec-region" className="block text-xs font-medium mb-1">Region</label>
                  <select
                    id="cms-rec-region"
                    value={recRegion}
                    onChange={(e) => setRecRegion(e.target.value as RegionSlug)}
                    className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                  >
                    <option value="africa">Africa</option>
                    <option value="europe">Europe</option>
                    <option value="asia">Asia</option>
                    <option value="middle-east">Middle East</option>
                    <option value="north-america">North America</option>
                    <option value="south-america">South America</option>
                    <option value="oceania">Oceania</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label htmlFor="cms-rec-prep" className="block text-xs font-medium mb-1">Prep (m)</label>
                  <input
                    id="cms-rec-prep"
                    type="number"
                    value={recPrep}
                    onChange={(e) => setRecPrep(Number(e.target.value))}
                    className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="cms-rec-cook" className="block text-xs font-medium mb-1">Cook (m)</label>
                  <input
                    id="cms-rec-cook"
                    type="number"
                    value={recCook}
                    onChange={(e) => setRecCook(Number(e.target.value))}
                    className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="cms-rec-serv" className="block text-xs font-medium mb-1">Servings</label>
                  <input
                    id="cms-rec-serv"
                    type="number"
                    value={recServings}
                    onChange={(e) => setRecServings(Number(e.target.value))}
                    className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="cms-rec-status" className="block text-xs font-medium mb-1">Status</label>
                <select
                  id="cms-rec-status"
                  value={canPublish ? recStatus : 'draft'}
                  disabled={!canPublish}
                  onChange={(e) => setRecStatus(e.target.value as ContentStatus)}
                  className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm disabled:opacity-60"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              {formError && <p className="text-xs text-[#9a2e1a]">{formError}</p>}
              <button
                type="submit"
                className="w-full py-2.5 bg-[#244032] text-[#faf8f4] text-xs font-medium cursor-pointer"
              >
                Save Recipe Draft
              </button>
            </form>
          ) : (
            <form onSubmit={handleCreateStoryDraft} className="space-y-3.5" noValidate>
              <div>
                <label htmlFor="cms-st-title" className="block text-xs font-medium mb-1">Story Title</label>
                <input
                  id="cms-st-title"
                  value={stTitle}
                  onChange={(e) => setStTitle(e.target.value)}
                  className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="cms-st-sub" className="block text-xs font-medium mb-1">Subtitle</label>
                <input
                  id="cms-st-sub"
                  value={stSubtitle}
                  onChange={(e) => setStSubtitle(e.target.value)}
                  className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cms-st-cat" className="block text-xs font-medium mb-1">Category</label>
                  <select
                    id="cms-st-cat"
                    value={stCategory}
                    onChange={(e) => setStCategory(e.target.value as StoryCategory)}
                    className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                  >
                    <option value="Food Culture">Food Culture</option>
                    <option value="Food Science">Food Science</option>
                    <option value="Culinary History">Culinary History</option>
                    <option value="Traditional Cooking">Traditional Cooking</option>
                    <option value="Ingredients">Ingredients</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="cms-st-min" className="block text-xs font-medium mb-1">Read (m)</label>
                  <input
                    id="cms-st-min"
                    type="number"
                    value={stMinutes}
                    onChange={(e) => setStMinutes(Number(e.target.value))}
                    className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="cms-st-lead" className="block text-xs font-medium mb-1">Lead Paragraph</label>
                <textarea
                  id="cms-st-lead"
                  rows={4}
                  value={stLead}
                  onChange={(e) => setStLead(e.target.value)}
                  className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label htmlFor="cms-st-status" className="block text-xs font-medium mb-1">Status</label>
                <select
                  id="cms-st-status"
                  value={canPublish ? stStatus : 'draft'}
                  disabled={!canPublish}
                  onChange={(e) => setStStatus(e.target.value as ContentStatus)}
                  className="w-full bg-[#faf8f4] border border-[#d6cebe] px-3 py-2 text-sm disabled:opacity-60"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              {formError && <p className="text-xs text-[#9a2e1a]">{formError}</p>}
              <button
                type="submit"
                className="w-full py-2.5 bg-[#244032] text-[#faf8f4] text-xs font-medium cursor-pointer"
              >
                Save Story Draft
              </button>
            </form>
          )}

          {/* Media Storage Validation Check */}
          <div className="pt-4 border-t border-[#e4ded3] space-y-2">
            <label htmlFor="cms-media-test" className="block text-xs font-medium text-[#171614]">
              Test Image Upload Validation (AVIF / WebP / JPEG / PNG, Max 5 MB)
            </label>
            <input
              id="cms-media-test"
              type="file"
              accept="image/avif,image/webp,image/jpeg,image/png"
              onChange={handleImageCheck}
              className="text-xs text-[#4a4741]"
            />
            {uploadNotice && <p className="text-xs text-[#244032]">{uploadNotice}</p>}
          </div>
        </section>

        {/* Content Inventory List */}
        <section className="lg:col-span-7 space-y-4">
          <h2 className="font-editorial text-2xl font-semibold text-[#171614]">
            {tab === 'recipes' ? 'Recipe Inventory' : 'Story Inventory'}
          </h2>
          <div className="divide-y divide-[#e4ded3] border-y border-[#e4ded3] bg-[#ffffff]">
            {(tab === 'recipes' ? allRecipesIncludingDrafts : allStoriesIncludingDrafts).map(
              (item) => {
                const isSandbox = item.id.startsWith('sandbox-');
                return (
                  <div key={item.id} className="p-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-editorial text-xl font-semibold text-[#171614] truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#6e6a63]">
                        Status: <strong className="uppercase">{item.status}</strong> · Issue{' '}
                        {item.issueNumber} {isSandbox ? '· Local Sandbox Item' : '· Core Archive'}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        aria-label={`Change status for ${item.title}`}
                        disabled={!canPublish}
                        value={item.status}
                        onChange={(e) =>
                          updateContentStatus(
                            tab === 'recipes' ? 'recipe' : 'story',
                            item.id,
                            e.target.value as ContentStatus,
                          )
                        }
                        className="bg-[#faf8f4] border border-[#d6cebe] px-2.5 py-1.5 text-xs disabled:opacity-50"
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>

                      {isSandbox && (
                        <button
                          type="button"
                          onClick={() =>
                            deleteSandboxDraft(tab === 'recipes' ? 'recipe' : 'story', item.id)
                          }
                          className="p-1.5 text-[#9a2e1a] hover:bg-[#fdf2ef] cursor-pointer"
                          aria-label={`Delete sandbox draft ${item.title}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              },
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
