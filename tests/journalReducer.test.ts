import { describe, expect, it } from '@jest/globals';
import contentReducer, {
  deleteJournalEntry,
  hydrateFavourites,
  hydrateJournalEntries,
  saveJournalEntry,
} from '../src/store/contentSlice';
import type { Article, JournalEntry } from '../src/types';

const article: Article = {
  id: 42,
  title: 'A new view of the cosmos',
  summary: 'A locally stored article used in reducer tests.',
  newsSite: 'AstroSphere Test',
  publishedAt: '2025-01-01T00:00:00Z',
  imageUrl: null,
  url: 'https://example.test/article',
};

describe('journal entry reducer lifecycle', () => {
  it('adds, edits, then deletes a note for the hydrated favourite', () => {
    const userId = 7;
    let state = contentReducer(undefined, { type: 'test/init' });
    state = contentReducer(state, hydrateFavourites.pending('fav-load', userId));
    state = contentReducer(
      state,
      hydrateFavourites.fulfilled(
        { userId, articles: [article] },
        'fav-load',
        userId,
      ),
    );
    state = contentReducer(state, hydrateJournalEntries.pending('journal-load', userId));
    state = contentReducer(
      state,
      hydrateJournalEntries.fulfilled(
        { userId, entries: {} },
        'journal-load',
        userId,
      ),
    );

    const firstEntry: JournalEntry = { note: 'First thought', photoUrl: null };
    state = contentReducer(
      state,
      saveJournalEntry.fulfilled(
        { userId, articleId: article.id, entry: firstEntry, cleanupWarning: null },
        'save-first',
        { userId, articleId: article.id, entry: firstEntry },
      ),
    );
    expect(state.journalEntries[article.id]).toEqual(firstEntry);

    const editedEntry: JournalEntry = { note: 'Edited thought', photoUrl: null };
    state = contentReducer(
      state,
      saveJournalEntry.fulfilled(
        { userId, articleId: article.id, entry: editedEntry, cleanupWarning: null },
        'save-edited',
        { userId, articleId: article.id, entry: editedEntry },
      ),
    );
    expect(state.journalEntries[article.id]).toEqual(editedEntry);

    state = contentReducer(
      state,
      deleteJournalEntry.fulfilled(
        { userId, articleId: article.id, entry: null, cleanupWarning: null },
        'delete-entry',
        { userId, articleId: article.id },
      ),
    );
    expect(state.journalEntries[article.id]).toBeUndefined();
  });
});
