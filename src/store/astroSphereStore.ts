import {
  createContext,
  useContext,
  useState,
} from 'react';
import type {
  HomePreviewState,
  JournalEntry,
} from '../types';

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
  const [favouriteIds, setFavouriteIds] = useState<string[]>([
    'europa-ocean',
    'deep-field',
  ]);
  const [journalEntries, setJournalEntries] =
    useState<Record<string, JournalEntry>>(initialEntries);
  const [homePreviewState, setHomePreviewState] =
    useState<HomePreviewState>('loaded');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('Maya Chen');
  const [username, setUsername] = useState('maya');
  const [lightModePreview, setLightModePreview] = useState(false);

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

  function signIn(name: string, user: string) {
    setUserName(name);
    setUsername(user);
    setIsAuthenticated(true);
  }

  function signOut() {
    setIsAuthenticated(false);
    setUserName('');
    setUsername('');
  }

  return {
    favouriteIds,
    journalEntries,
    homePreviewState,
    setHomePreviewState,
    isAuthenticated,
    userName,
    username,
    lightModePreview,
    setLightModePreview,
    toggleFavourite,
    saveJournalEntry,
    deleteJournalEntry,
    signIn,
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
