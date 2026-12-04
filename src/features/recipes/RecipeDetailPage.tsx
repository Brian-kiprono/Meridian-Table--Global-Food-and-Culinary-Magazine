import {
  AlertTriangle,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Minus,
  Plus,
  Printer,
  Share2,
  Timer,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useMagazine } from '../../app/providers/MagazineProvider';
import { Link } from '../../app/routes/router';
import { ResponsiveImage } from '../../components/media/ResponsiveImage';
import { MEDIA_ASSETS } from '../../lib/mediaAssets';
import { applyPageSeo, buildRecipeJsonLd } from '../../lib/seo';
import { formatMinutesLabel, scaleIngredient } from '../../utils/recipeMath';

export function RecipeDetailPage({ slug }: { slug: string }) {
  const {
    recipes,
    isRecipeBookmarked,
    toggleBookmarkRecipe,
    recordVisit,
    startTimer,
  } = useMagazine();

  const recipe = useMemo(() => recipes.find((r) => r.slug === slug), [recipes, slug]);

  const [servings, setServings] = useState(recipe?.defaultServings ?? 4);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [cookingMode, setCookingMode] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [shareFeedback, setShareFeedback] = useState(false);

  const recipeSlug = recipe?.slug;

  useEffect(() => {
    if (!recipe) return;
    setServings(recipe.defaultServings);
    setCheckedIds({});
    setActiveStep(0);
    setCookingMode(false);

    const media = MEDIA_ASSETS[recipe.mediaId];
    applyPageSeo({
      title: `${recipe.title} – Meridian Table`,
      description: recipe.intro,
      path: `/recipes/${recipe.slug}`,
      ogType: 'article',
      imageSrc: media?.fallbackSrc,
      structuredData: buildRecipeJsonLd(recipe),
    });
  }, [recipeSlug]);

  useEffect(() => {
    if (!recipe) return;
    recordVisit('recipe', recipe.slug, recipe.title);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recipeSlug]);

  if (!recipe) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-editorial text-4xl font-semibold">Recipe Not Found</h1>
        <p className="text-sm text-[#4a4741]">
          The requested recipe could not be found in the current Meridian Table archive.
        </p>
        <Link to="/recipes" className="inline-block px-5 py-2.5 bg-[#171614] text-[#faf8f4] text-sm">
          Return to Recipe Library
        </Link>
      </div>
    );
  }

  const bookmarked = isRecipeBookmarked(recipe.slug);
  const related = recipes.filter((r) => recipe.relatedRecipeSlugs.includes(r.slug));

  const ingredientGroups = useMemo(() => {
    const groups = new Map<string, typeof recipe.ingredients>();
    for (const ing of recipe.ingredients) {
      const label = ing.group ?? 'Ingredients';
      const list = groups.get(label) ?? [];
      list.push(ing);
      groups.set(label, list);
    }
    return Array.from(groups.entries());
  }, [recipe.ingredients]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: recipe.title, text: recipe.subtitle, url });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setShareFeedback(true);
      window.setTimeout(() => setShareFeedback(false), 2200);
    } catch {
      setShareFeedback(false);
    }
  };

  return (
    <article className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="no-print text-xs text-[#6e6a63] mb-6 flex items-center gap-2">
        <Link to="/" className="hover:text-[#171614]">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/recipes" className="hover:text-[#171614]">Recipes</Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#171614] truncate">{recipe.title}</span>
      </nav>

      {/* Header & Hero Split */}
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pb-10 border-b border-[#e4ded3]">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="text-xs text-[#6e6a63]">
              <span>{recipe.cuisine}</span>
              <span aria-hidden="true"> · </span>
              <span>Issue No. {recipe.issueNumber}</span>
              <span aria-hidden="true"> · </span>
              <span>{recipe.difficulty}</span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614] leading-[1.08] text-balance">
              {recipe.title}
            </h1>

            <p className="text-base text-[#4a4741] leading-relaxed">{recipe.intro}</p>
            <p className="text-xs text-[#6e6a63]">By {recipe.authorName} · Published {recipe.publishedAt}</p>
          </div>

          <div className="space-y-5">
            {/* Timings Grid */}
            <dl className="grid grid-cols-3 gap-4 pt-5 border-t border-[#e4ded3]">
              <div>
                <dt className="text-xs text-[#6e6a63]">Prep Time</dt>
                <dd className="font-mono-num text-sm font-medium text-[#171614] mt-1">
                  {formatMinutesLabel(recipe.prepMinutes)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6e6a63]">Cook Time</dt>
                <dd className="font-mono-num text-sm font-medium text-[#171614] mt-1">
                  {formatMinutesLabel(recipe.cookMinutes)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6e6a63]">Active Total</dt>
                <dd className="font-mono-num text-sm font-medium text-[#171614] mt-1">
                  {formatMinutesLabel(recipe.totalMinutes)}
                </dd>
              </div>
            </dl>

            {/* Interactive Utility Actions */}
            <div className="no-print flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => toggleBookmarkRecipe(recipe.slug)}
                aria-pressed={bookmarked}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border transition-colors cursor-pointer ${
                  bookmarked
                    ? 'bg-[#244032] text-[#faf8f4] border-[#244032]'
                    : 'bg-[#ffffff] text-[#171614] border-[#d6cebe] hover:bg-[#f3efe7]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{bookmarked ? 'Saved' : 'Save Recipe'}</span>
              </button>

              <button
                type="button"
                onClick={() => setCookingMode((m) => !m)}
                aria-pressed={cookingMode}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border transition-colors cursor-pointer ${
                  cookingMode
                    ? 'bg-[#9f5b17] text-[#faf8f4] border-[#9f5b17]'
                    : 'bg-[#ffffff] text-[#171614] border-[#d6cebe] hover:bg-[#f3efe7]'
                }`}
              >
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{cookingMode ? 'Exit Cooking Mode' : 'Step-by-Step Cooking Mode'}</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#ffffff] text-[#171614] border border-[#d6cebe] hover:bg-[#f3efe7] cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Print</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#ffffff] text-[#171614] border border-[#d6cebe] hover:bg-[#f3efe7] cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{shareFeedback ? 'Link Copied' : 'Share'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <ResponsiveImage
            mediaId={recipe.mediaId}
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            aspectClassName="aspect-[4/3] lg:h-full"
          />
        </div>
      </header>

      {/* Step-by-Step Focused Cooking Mode Banner */}
      {cookingMode && (
        <section
          aria-label="Focused Cooking Mode"
          className="no-print my-8 bg-[#171614] text-[#faf8f4] p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#33302b] pb-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#c9bfa8]">
                Focused Cooking Mode · Step {activeStep + 1} of {recipe.steps.length}
              </p>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold mt-1">
                {recipe.steps[activeStep]?.title}
              </h2>
            </div>

            {recipe.steps[activeStep]?.timerMinutes && (
              <button
                type="button"
                onClick={() =>
                  startTimer(
                    `${recipe.slug}-step-${activeStep + 1}`,
                    `${recipe.title.slice(0, 22)} · Step ${activeStep + 1}`,
                    recipe.steps[activeStep]!.timerMinutes!,
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#9f5b17] hover:bg-[#864b12] text-[#faf8f4] text-xs font-medium cursor-pointer"
              >
                <Timer className="w-4 h-4" aria-hidden="true" />
                <span>Start {recipe.steps[activeStep]!.timerMinutes} min Timer</span>
              </button>
            )}
          </div>

          <p className="text-base sm:text-lg leading-relaxed text-[#f1ede5] max-w-3xl">
            {recipe.steps[activeStep]?.instruction}
          </p>

          {recipe.steps[activeStep]?.tip && (
            <p className="text-sm text-[#c9bfa8] italic">
              Kitchen note: {recipe.steps[activeStep]!.tip}
            </p>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-[#33302b]">
            <button
              type="button"
              disabled={activeStep === 0}
              onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#4a4741] text-xs disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Previous Step
            </button>
            <button
              type="button"
              disabled={activeStep >= recipe.steps.length - 1}
              onClick={() => setActiveStep((s) => Math.min(recipe.steps.length - 1, s + 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#faf8f4] text-[#171614] text-xs font-medium disabled:opacity-40 cursor-pointer"
            >
              Next Step <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      )}

      {/* Main Two-Column Recipe Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10">
        {/* Ingredients & Equipment Sidebar */}
        <aside className="lg:col-span-5 space-y-8">
          <div className="bg-[#f3efe7] border border-[#e4ded3] p-6 space-y-6">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#dfd7c9]">
              <div>
                <h2 className="font-editorial text-2xl font-semibold text-[#171614]">Ingredients</h2>
                <p className="text-xs text-[#6e6a63] mt-0.5">
                  Yield: <span className="font-mono-num font-medium text-[#171614]">{servings}</span>{' '}
                  {recipe.servingsUnit}
                </p>
              </div>

              {/* Serving Size Scaler */}
              <div className="no-print flex items-center border border-[#d6cebe] bg-[#faf8f4]">
                <button
                  type="button"
                  onClick={() => setServings((s) => Math.max(1, s - 1))}
                  className="p-2 text-[#171614] hover:bg-[#e5dfd3] cursor-pointer"
                  aria-label="Decrease servings"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 font-mono-num text-xs font-medium text-[#171614]" aria-live="polite">
                  {servings}
                </span>
                <button
                  type="button"
                  onClick={() => setServings((s) => Math.min(24, s + 1))}
                  className="p-2 text-[#171614] hover:bg-[#e5dfd3] cursor-pointer"
                  aria-label="Increase servings"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {servings !== recipe.defaultServings && (
              <p className="text-xs text-[#244032]">
                Scaled from base {recipe.defaultServings} servings. Fixed-pan oils and aromatics marked
                to taste remain unchanged for culinary balance.
              </p>
            )}

            <div className="space-y-6">
              {ingredientGroups.map(([groupName, items]) => (
                <div key={groupName} className="space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-[#6e6a63]">
                    {groupName}
                  </h3>
                  <ul className="space-y-2">
                    {items.map((ing) => {
                      const { displayAmount } = scaleIngredient(ing, recipe.defaultServings, servings);
                      const checked = Boolean(checkedIds[ing.id]);
                      return (
                        <li key={ing.id} className="flex items-start gap-3">
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            onClick={() =>
                              setCheckedIds((prev) => ({ ...prev, [ing.id]: !prev[ing.id] }))
                            }
                            className={`no-print mt-0.5 w-4 h-4 border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#244032] border-[#244032] text-[#faf8f4]'
                                : 'border-[#b8b0a2] bg-[#faf8f4]'
                            }`}
                          >
                            {checked && <Check className="w-3 h-3" />}
                          </button>
                          <span
                            className={`text-sm leading-snug ${
                              checked ? 'line-through text-[#8c867c]' : 'text-[#171614]'
                            }`}
                          >
                            {ing.scaleMode === 'to-taste' ? (
                              <>
                                {ing.name} <span className="text-[#6e6a63]">(to taste)</span>
                              </>
                            ) : (
                              <>
                                <strong className="font-mono-num font-medium">
                                  {displayAmount} {ing.unit}
                                </strong>{' '}
                                {ing.name}
                                {ing.preparation ? `, ${ing.preparation}` : ''}
                              </>
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Equipment */}
          {recipe.equipment.length > 0 && (
            <div className="border border-[#e4ded3] bg-[#ffffff] p-6 space-y-3">
              <h3 className="font-editorial text-xl font-semibold text-[#171614]">Essential Equipment</h3>
              <ul className="space-y-1.5 text-sm text-[#4a4741] list-disc pl-4">
                {recipe.equipment.map((eq) => (
                  <li key={eq}>{eq}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Allergen & Estimated Nutrition */}
          <div className="border border-[#e4ded3] bg-[#ffffff] p-6 space-y-4">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#6e6a63] flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-[#9f5b17]" aria-hidden="true" />
                <span>Allergen Information</span>
              </h3>
              <p className="text-sm text-[#171614] mt-1.5">{recipe.allergens.join(' · ')}</p>
            </div>

            <div className="pt-4 border-t border-[#e4ded3]">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#6e6a63]">
                Estimated Nutrition (Per Serving)
              </h3>
              <dl className="grid grid-cols-4 gap-2 mt-2.5 text-center bg-[#faf8f4] p-3 border border-[#e4ded3]">
                <div>
                  <dt className="text-[11px] text-[#6e6a63]">Calories</dt>
                  <dd className="font-mono-num text-sm font-medium">{recipe.nutrition.caloriesPerServing}</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#6e6a63]">Protein</dt>
                  <dd className="font-mono-num text-sm font-medium">{recipe.nutrition.proteinGrams}g</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#6e6a63]">Carbs</dt>
                  <dd className="font-mono-num text-sm font-medium">{recipe.nutrition.carbsGrams}g</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#6e6a63]">Fat</dt>
                  <dd className="font-mono-num text-sm font-medium">{recipe.nutrition.fatGrams}g</dd>
                </div>
              </dl>
              <p className="text-[11px] text-[#6e6a63] mt-2 leading-relaxed">
                Calculated estimate only ({recipe.nutrition.note}).
              </p>
            </div>
          </div>
        </aside>

        {/* Preparation Instructions */}
        <section className="lg:col-span-7 space-y-10">
          <div>
            <h2 className="font-editorial text-3xl font-semibold text-[#171614] pb-4 border-b border-[#e4ded3]">
              Method
            </h2>
            <ol className="divide-y divide-[#e4ded3]">
              {recipe.steps.map((step, index) => (
                <li
                  key={step.stepNumber}
                  className={`py-6 transition-colors ${
                    cookingMode && activeStep === index ? 'bg-[#f3efe7] px-4 -mx-4' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
                    <h3 className="font-editorial text-2xl font-semibold text-[#171614]">
                      <span className="font-mono-num text-sm text-[#9f5b17] mr-3">
                        0{step.stepNumber}
                      </span>
                      {step.title}
                    </h3>
                    {step.timerMinutes && (
                      <button
                        type="button"
                        onClick={() =>
                          startTimer(
                            `${recipe.slug}-step-${step.stepNumber}`,
                            `${recipe.title.slice(0, 20)} · Step ${step.stepNumber}`,
                            step.timerMinutes!,
                          )
                        }
                        className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#f1ede5] hover:bg-[#244032] hover:text-[#faf8f4] text-[#171614] transition-colors cursor-pointer"
                      >
                        <Timer className="w-3.5 h-3.5" aria-hidden="true" />
                        <span className="font-mono-num">{step.timerMinutes} min timer</span>
                      </button>
                    )}
                  </div>
                  <p className="text-base text-[#2b2926] leading-relaxed">{step.instruction}</p>
                  {step.tip && (
                    <p className="text-sm text-[#4a4741] italic mt-3">
                      Test Kitchen Note: {step.tip}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>

          {/* Notes, Substitutions & Storage */}
          <div className="border-t border-[#e4ded3] pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="font-editorial text-xl font-semibold text-[#171614]">Cooking Notes</h3>
              <ul className="space-y-2 text-sm text-[#4a4741] leading-relaxed list-disc pl-4">
                {recipe.cookingTips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="font-editorial text-xl font-semibold text-[#171614]">
                Substitutions &amp; Storage
              </h3>
              <ul className="space-y-2 text-sm text-[#4a4741] leading-relaxed list-disc pl-4">
                {recipe.substitutions.map((sub) => (
                  <li key={sub}>{sub}</li>
                ))}
              </ul>
              <p className="text-sm text-[#4a4741] leading-relaxed pt-1">
                <strong className="text-[#171614] font-medium">Storage:</strong> {recipe.storageInstructions}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Related Recipes */}
      {related.length > 0 && (
        <section className="no-print mt-16 pt-10 border-t border-[#e4ded3]">
          <h2 className="font-editorial text-3xl font-semibold text-[#171614] mb-6">
            Companion Recipes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/recipes/${item.slug}`}
                className="group grid grid-cols-12 gap-4 items-center border border-[#e4ded3] bg-[#ffffff] p-4 hover:bg-[#f3efe7] transition-colors"
              >
                <div className="col-span-5">
                  <ResponsiveImage mediaId={item.mediaId} aspectClassName="aspect-[4/3]" />
                </div>
                <div className="col-span-7 space-y-1.5">
                  <p className="text-xs text-[#6e6a63]">
                    {item.cuisine} · {formatMinutesLabel(item.totalMinutes)}
                  </p>
                  <h3 className="font-editorial text-xl font-semibold text-[#171614] group-hover:text-[#244032]">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
