import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authProvider, type AuthConfigurationStatus } from '../../services/auth/authProvider';
import { contentRepository } from '../../services/database/contentRepository';
import type {
  ChefProfile,
  ContentStatus,
  IngredientEntry,
  MagazineIssue,
  Recipe,
  RegionGuide,
  Story,
  UserProfile,
  UserRole,
} from '../../types/editorial';

export interface ActiveTimer {
  id: string;
  label: string;
  totalSeconds: number;
  remainingSeconds: number;
  running: boolean;
  completed: boolean;
}

interface MagazineContextValue {
  recipes: Recipe[];
  allRecipesIncludingDrafts: Recipe[];
  stories: Story[];
  allStoriesIncludingDrafts: Story[];
  ingredients: IngredientEntry[];
  regions: RegionGuide[];
  chefs: ChefProfile[];
  issues: MagazineIssue[];
  user: UserProfile | null;
  authConfig: AuthConfigurationStatus;
  localBookmarks: { recipes: string[]; stories: string[] };
  newsletterSubscribersCount: number;
  isNewsletterSubscribed: boolean;
  engagementViews: Record<string, number>;
  timers: ActiveTimer[];
  signInSandbox: (input: { email: string; displayName: string; role: UserRole }) => void;
  signOut: () => void;
  updateRoleSandbox: (role: UserRole) => void;
  toggleBookmarkRecipe: (slug: string) => void;
  toggleBookmarkStory: (slug: string) => void;
  isRecipeBookmarked: (slug: string) => boolean;
  isStoryBookmarked: (slug: string) => boolean;
  recordVisit: (type: 'recipe' | 'story', slug: string, title: string) => void;
  subscribeNewsletter: (email: string) => void;
  saveRecipeDraft: (recipe: Recipe) => void;
  saveStoryDraft: (story: Story) => void;
  updateContentStatus: (kind: 'recipe' | 'story', id: string, status: ContentStatus) => void;
  deleteSandboxDraft: (kind: 'recipe' | 'story', id: string) => void;
  startTimer: (id: string, label: string, minutes: number) => void;
  toggleTimerRunning: (id: string) => void;
  resetTimer: (id: string) => void;
  dismissTimer: (id: string) => void;
}

const MagazineContext = createContext<MagazineContextValue | null>(null);

const GUEST_BOOKMARKS_KEY = 'meridian_guest_bookmarks_v1';
const NEWSLETTER_KEY = 'meridian_newsletter_emails_v1';

function readGuestBookmarks(): { recipes: string[]; stories: string[] } {
  if (typeof window === 'undefined') return { recipes: [], stories: [] };
  try {
    const raw = window.localStorage.getItem(GUEST_BOOKMARKS_KEY);
    return raw ? (JSON.parse(raw) as { recipes: string[]; stories: string[] }) : { recipes: [], stories: [] };
  } catch {
    return { recipes: [], stories: [] };
  }
}

function readNewsletterList(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(NEWSLETTER_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function playGentleChime() {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.95);
  } catch {
    // Audio playback optional
  }
}

export function MagazineProvider({ children }: { children: React.ReactNode }) {
  const [contentRevision, setContentRevision] = useState(0);
  const [engagementRevision, setEngagementRevision] = useState(0);
  const [user, setUser] = useState<UserProfile | null>(() => authProvider.getCurrentSession());
  const [guestBookmarks, setGuestBookmarks] = useState<{ recipes: string[]; stories: string[] }>(() =>
    readGuestBookmarks(),
  );
  const [newsletterEmails, setNewsletterEmails] = useState<string[]>(() => readNewsletterList());
  const [timers, setTimers] = useState<ActiveTimer[]>([]);

  const authConfig = useMemo(() => authProvider.getConfigStatus(), []);

  // Tick active timers every second
  useEffect(() => {
    const hasRunning = timers.some((t) => t.running && !t.completed);
    if (!hasRunning) return;

    const interval = window.setInterval(() => {
      setTimers((prev) =>
        prev.map((timer) => {
          if (!timer.running || timer.completed) return timer;
          const nextRemaining = timer.remainingSeconds - 1;
          if (nextRemaining <= 0) {
            playGentleChime();
            if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
              try {
                new Notification('Meridian Table Timer Complete', {
                  body: `${timer.label} is ready.`,
                });
              } catch {
                // Notification blocked or unsupported
              }
            }
            return {
              ...timer,
              remainingSeconds: 0,
              running: false,
              completed: true,
            };
          }
          return { ...timer, remainingSeconds: nextRemaining };
        }),
      );
    }, 1000);

    return () => window.clearInterval(interval);
  }, [timers]);

  const recipes = useMemo(() => contentRepository.getRecipes(), [contentRevision]);
  const allRecipesIncludingDrafts = useMemo(
    () => contentRepository.getRecipes({ includeDrafts: true }),
    [contentRevision],
  );
  const stories = useMemo(() => contentRepository.getStories(), [contentRevision]);
  const allStoriesIncludingDrafts = useMemo(
    () => contentRepository.getStories({ includeDrafts: true }),
    [contentRevision],
  );
  const ingredients = useMemo(() => contentRepository.getIngredients(), []);
  const regions = useMemo(() => contentRepository.getRegions(), []);
  const chefs = useMemo(() => contentRepository.getChefs(), []);
  const issues = useMemo(() => contentRepository.getIssues(), []);
  const engagementViews = useMemo(
    () => contentRepository.getWeeklyEngagementCounts(),
    [engagementRevision],
  );

  const activeBookmarks = user
    ? { recipes: user.savedRecipeSlugs, stories: user.savedStorySlugs }
    : guestBookmarks;

  const signInSandbox = useCallback((input: { email: string; displayName: string; role: UserRole }) => {
    const profile = authProvider.signInSandbox(input);
    setUser(profile);
  }, []);

  const signOut = useCallback(() => {
    authProvider.signOut();
    setUser(null);
  }, []);

  const updateRoleSandbox = useCallback((role: UserRole) => {
    const updated = authProvider.updateProfile({ role });
    if (updated) setUser(updated);
  }, []);

  const toggleBookmarkRecipe = useCallback(
    (slug: string) => {
      if (user) {
        const exists = user.savedRecipeSlugs.includes(slug);
        const next = exists
          ? user.savedRecipeSlugs.filter((s) => s !== slug)
          : [slug, ...user.savedRecipeSlugs];
        const updated = authProvider.updateProfile({ savedRecipeSlugs: next });
        if (updated) setUser(updated);
      } else {
        setGuestBookmarks((prev) => {
          const exists = prev.recipes.includes(slug);
          const next = {
            ...prev,
            recipes: exists ? prev.recipes.filter((s) => s !== slug) : [slug, ...prev.recipes],
          };
          if (typeof window !== 'undefined') {
            window.localStorage.setItem(GUEST_BOOKMARKS_KEY, JSON.stringify(next));
          }
          return next;
        });
      }
    },
    [user],
  );

  const toggleBookmarkStory = useCallback(
    (slug: string) => {
      if (user) {
        const exists = user.savedStorySlugs.includes(slug);
        const next = exists
          ? user.savedStorySlugs.filter((s) => s !== slug)
          : [slug, ...user.savedStorySlugs];
        const updated = authProvider.updateProfile({ savedStorySlugs: next });
        if (updated) setUser(updated);
      } else {
        setGuestBookmarks((prev) => {
          const exists = prev.stories.includes(slug);
          const next = {
            ...prev,
            stories: exists ? prev.stories.filter((s) => s !== slug) : [slug, ...prev.stories],
          };
          if (typeof window !== 'undefined') {
            window.localStorage.setItem(GUEST_BOOKMARKS_KEY, JSON.stringify(next));
          }
          return next;
        });
      }
    },
    [user],
  );

  const isRecipeBookmarked = useCallback(
    (slug: string) => activeBookmarks.recipes.includes(slug),
    [activeBookmarks.recipes],
  );

  const isStoryBookmarked = useCallback(
    (slug: string) => activeBookmarks.stories.includes(slug),
    [activeBookmarks.stories],
  );

  const recordVisit = useCallback(
    (type: 'recipe' | 'story', slug: string, title: string) => {
      contentRepository.recordView(type, slug);
      setEngagementRevision((r) => r + 1);
      if (user) {
        const filtered = user.readingHistory.filter((item) => !(item.type === type && item.slug === slug));
        const nextHistory = [
          { type, slug, title, visitedAt: new Date().toISOString() },
          ...filtered,
        ].slice(0, 15);
        const updated = authProvider.updateProfile({ readingHistory: nextHistory });
        if (updated) setUser(updated);
      }
    },
    [user],
  );

  const subscribeNewsletter = useCallback(
    (email: string) => {
      const normalized = email.trim().toLowerCase();
      setNewsletterEmails((prev) => {
        const next = prev.includes(normalized) ? prev : [...prev, normalized];
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(next));
        }
        return next;
      });
      if (user) {
        const updated = authProvider.updateProfile({ newsletterSubscribed: true });
        if (updated) setUser(updated);
      }
    },
    [user],
  );

  const saveRecipeDraft = useCallback((recipe: Recipe) => {
    contentRepository.saveSandboxRecipeDraft(recipe);
    setContentRevision((r) => r + 1);
  }, []);

  const saveStoryDraft = useCallback((story: Story) => {
    contentRepository.saveSandboxStoryDraft(story);
    setContentRevision((r) => r + 1);
  }, []);

  const updateContentStatus = useCallback((kind: 'recipe' | 'story', id: string, status: ContentStatus) => {
    contentRepository.updateSandboxContentStatus(kind, id, status);
    setContentRevision((r) => r + 1);
  }, []);

  const deleteSandboxDraft = useCallback((kind: 'recipe' | 'story', id: string) => {
    contentRepository.deleteSandboxDraft(kind, id);
    setContentRevision((r) => r + 1);
  }, []);

  const startTimer = useCallback((id: string, label: string, minutes: number) => {
    if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }
    const seconds = Math.max(1, Math.round(minutes * 60));
    setTimers((prev) => {
      const exists = prev.find((t) => t.id === id);
      if (exists) {
        return prev.map((t) =>
          t.id === id
            ? { ...t, totalSeconds: seconds, remainingSeconds: seconds, running: true, completed: false }
            : t,
        );
      }
      return [
        ...prev,
        {
          id,
          label,
          totalSeconds: seconds,
          remainingSeconds: seconds,
          running: true,
          completed: false,
        },
      ];
    });
  }, []);

  const toggleTimerRunning = useCallback((id: string) => {
    setTimers((prev) =>
      prev.map((t) => (t.id === id && !t.completed ? { ...t, running: !t.running } : t)),
    );
  }, []);

  const resetTimer = useCallback((id: string) => {
    setTimers((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, remainingSeconds: t.totalSeconds, running: false, completed: false }
          : t,
      ),
    );
  }, []);

  const dismissTimer = useCallback((id: string) => {
    setTimers((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const value: MagazineContextValue = {
    recipes,
    allRecipesIncludingDrafts,
    stories,
    allStoriesIncludingDrafts,
    ingredients,
    regions,
    chefs,
    issues,
    user,
    authConfig,
    localBookmarks: activeBookmarks,
    newsletterSubscribersCount: newsletterEmails.length,
    isNewsletterSubscribed: newsletterEmails.length > 0 || Boolean(user?.newsletterSubscribed),
    engagementViews,
    timers,
    signInSandbox,
    signOut,
    updateRoleSandbox,
    toggleBookmarkRecipe,
    toggleBookmarkStory,
    isRecipeBookmarked,
    isStoryBookmarked,
    recordVisit,
    subscribeNewsletter,
    saveRecipeDraft,
    saveStoryDraft,
    updateContentStatus,
    deleteSandboxDraft,
    startTimer,
    toggleTimerRunning,
    resetTimer,
    dismissTimer,
  };

  return <MagazineContext.Provider value={value}>{children}</MagazineContext.Provider>;
}

export function useMagazine() {
  const ctx = useContext(MagazineContext);
  if (!ctx) {
    throw new Error('useMagazine must be used inside MagazineProvider');
  }
  return ctx;
}
