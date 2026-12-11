import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import type {
  HomePreviewState,
  JournalEntry,
} from '../types';
import {
  getAuthErrorMessage,
  login as loginWithDummyJson,
  register as registerWithDummyJson,
} from '../services/authApi';
import { restoreAuthSession } from '../services/authSession';
import { authTokenStorage } from '../storage/authTokenStorage';
import type { AuthState } from '../types/auth';

const initialEntries: Record<string, JournalEntry> = {
  'europa-ocean': {
    note: 'The idea of an ocean beneath all that ice is incredible. Add this to our weekend reading list!',
    photoUrl:
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=85',
  },
  'deep-field': {
    note: 'Look up the James Webb images mentioned in this story.',
    photoUrl: null,
  },
};

export function useAstroSphereValue() {
  const [auth, setAuth] = useState<AuthState>({
    status: 'restoring',
    user: null,
    feedback: null,
  });
  const [favouriteIds, setFavouriteIds] = useState<string[]>([
    'europa-ocean',
    'deep-field',
  ]);
  const [journalEntries, setJournalEntries] =
    useState<Record<string, JournalEntry>>(initialEntries);
  const [homePreviewState, setHomePreviewState] =
    useState<HomePreviewState>('loaded');
  const [lightModePreview, setLightModePreview] = useState(false);

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      try {
        const user = await restoreAuthSession();
        if (!active) return;
        setAuth(
          user
            ? { status: 'authenticated', user, feedback: null }
            : { status: 'unauthenticated', user: null, feedback: null },
        );
      } catch (error) {
        if (!active) return;
        setAuth({
          status: 'unauthenticated',
          user: null,
          feedback: {
            kind: 'error',
            message: `We couldn't restore your saved session. ${getAuthErrorMessage(error)}`,
          },
        });
      }
    }

    void restoreSession();
    return () => {
      active = false;
    };
  }, []);

  function toggleFavourite(articleId: string) {
    setFavouriteIds((current) =>
      current.includes(articleId)
        ? current.filter((id) => id !== articleId)
        : [...current, articleId],
    );
  }

  function saveJournalEntry(articleId: string, entry: JournalEntry) {
    setJournalEntries((current) => ({ ...current, [articleId]: entry }));
  }

  function deleteJournalEntry(articleId: string) {
    setJournalEntries((current) => {
      const { [articleId]: _deleted, ...remaining } = current;
      return remaining;
    });
  }

  async function login(username: string, password: string) {
    const result = await loginWithDummyJson(username, password);
    await authTokenStorage.set(result.tokens);
    setAuth({
      status: 'authenticated',
      user: result.user,
      feedback: null,
    });
  }

  async function register(fullName: string, username: string, password: string) {
    await registerWithDummyJson({ fullName, username, password });
    setAuth({
      status: 'unauthenticated',
      user: null,
      feedback: {
        kind: 'success',
        message:
          "DummyJSON accepted the simulated registration, but it doesn't save new accounts. Sign in with an existing DummyJSON demo account instead.",
      },
    });
  }

  function clearAuthFeedback() {
    setAuth((current) =>
      current.status === 'unauthenticated'
        ? { ...current, feedback: null }
        : current,
    );
  }

  async function signOut() {
    setAuth({
      status: 'unauthenticated',
      user: null,
      feedback: null,
    });
    try {
      await authTokenStorage.clear();
    } catch (error) {
      setAuth({
        status: 'unauthenticated',
        user: null,
        feedback: {
          kind: 'error',
          message: `You have been signed out of this session, but the saved token could not be cleared. ${getAuthErrorMessage(error)}`,
        },
      });
    }
  }

  return {
    auth,
    favouriteIds,
    journalEntries,
    homePreviewState,
    setHomePreviewState,
    lightModePreview,
    setLightModePreview,
    toggleFavourite,
    saveJournalEntry,
    deleteJournalEntry,
    login,
    register,
    clearAuthFeedback,
    signOut,
  };
}

export type AstroSphereState = ReturnType<typeof useAstroSphereValue>;
export const AstroSphereContext = createContext<AstroSphereState | null>(null);

export function useAstroSphereState() {
  const state = useContext(AstroSphereContext);
  if (!state) {
    throw new Error('useAstroSphereState must be used inside AstroSphereProvider.');
  }
  return state;
}
