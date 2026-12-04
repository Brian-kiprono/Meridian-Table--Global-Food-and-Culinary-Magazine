import type { UserProfile, UserRole } from '../../types/editorial';

export interface AuthConfigurationStatus {
  mode: 'local-sandbox' | 'supabase-configured' | 'firebase-configured';
  isProductionAuthConfigured: boolean;
  providerLabel: string;
  notice: string;
}

export interface IAuthProvider {
  getConfigStatus(): AuthConfigurationStatus;
  getCurrentSession(): UserProfile | null;
  signInSandbox(input: { email: string; displayName: string; role: UserRole }): UserProfile;
  updateProfile(partial: Partial<Pick<UserProfile, 'displayName' | 'newsletterSubscribed' | 'preferredUnits' | 'savedRecipeSlugs' | 'savedStorySlugs' | 'readingHistory' | 'role'>>): UserProfile | null;
  signOut(): void;
}

const SESSION_KEY = 'meridian_reader_profile_v1';

export function getAuthConfigurationStatus(): AuthConfigurationStatus {
  const env = import.meta.env;
  if (env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY) {
    return {
      mode: 'supabase-configured',
      isProductionAuthConfigured: true,
      providerLabel: 'Supabase Auth (Configured via Environment)',
      notice: 'Production authentication credentials detected; connect your Supabase client adapter in src/services/auth/authProvider.ts.',
    };
  }
  if (env.VITE_FIREBASE_API_KEY && env.VITE_FIREBASE_PROJECT_ID) {
    return {
      mode: 'firebase-configured',
      isProductionAuthConfigured: true,
      providerLabel: 'Firebase Authentication (Configured via Environment)',
      notice: 'Production Firebase configuration detected; attach the Firebase Auth SDK adapter before publishing.',
    };
  }
  return {
    mode: 'local-sandbox',
    isProductionAuthConfigured: false,
    providerLabel: 'Local Development Sandbox (No Production Auth Backend)',
    notice:
      'Running in local browser sandbox mode for testing bookmarks, reading history, and editorial drafts. No passwords are stored or verified. Configure Supabase Auth or Firebase Authentication in .env for production accounts.',
  };
}

/**
 * LocalSandboxAuthProvider stores only non-sensitive reader preferences and local bookmarks
 * in browser storage so contributors and developers can test authenticated UI flows immediately
 * without simulating fake security or storing plaintext credentials.
 */
export class LocalSandboxAuthProvider implements IAuthProvider {
  getConfigStatus(): AuthConfigurationStatus {
    return getAuthConfigurationStatus();
  }

  getCurrentSession(): UserProfile | null {
    if (typeof window === 'undefined') return null;
    try {
      const raw = window.localStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as UserProfile) : null;
    } catch {
      return null;
    }
  }

  signInSandbox(input: { email: string; displayName: string; role: UserRole }): UserProfile {
    const existing = this.getCurrentSession();
    const profile: UserProfile = {
      id: existing?.id ?? `sandbox-${Date.now()}`,
      email: input.email.trim().toLowerCase(),
      displayName: input.displayName.trim(),
      role: input.role,
      authMode: 'local-sandbox',
      newsletterSubscribed: existing?.newsletterSubscribed ?? false,
      preferredUnits: existing?.preferredUnits ?? 'metric',
      savedRecipeSlugs: existing?.savedRecipeSlugs ?? [],
      savedStorySlugs: existing?.savedStorySlugs ?? [],
      readingHistory: existing?.readingHistory ?? [],
      createdAt: existing?.createdAt ?? new Date().toISOString(),
    };
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(profile));
    }
    return profile;
  }

  updateProfile(
    partial: Partial<
      Pick<
        UserProfile,
        | 'displayName'
        | 'newsletterSubscribed'
        | 'preferredUnits'
        | 'savedRecipeSlugs'
        | 'savedStorySlugs'
        | 'readingHistory'
        | 'role'
      >
    >,
  ): UserProfile | null {
    const current = this.getCurrentSession();
    if (!current) return null;
    const updated: UserProfile = {
      ...current,
      ...partial,
    };
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
    }
    return updated;
  }

  signOut(): void {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(SESSION_KEY);
    }
  }
}

export const authProvider: IAuthProvider = new LocalSandboxAuthProvider();
