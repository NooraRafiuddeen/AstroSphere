import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Article, JournalEntry } from '../types';
import {
  favouriteStorage,
  getFavouriteStorageErrorMessage,
} from '../storage/favouriteStorage';
import {
  getJournalStorageErrorMessage,
  journalStorage,
} from '../storage/journalStorage';
import { journalPhotoStorage } from '../storage/journalPhotoStorage';
import {
  appearanceStorage,
  getAppearanceStorageErrorMessage,
} from '../storage/appearanceStorage';
import type { AppearanceMode } from '../storage/appearanceStorage';
import type { RootState } from './index';
import { signOut } from './authSlice';

type LoadStatus = 'idle' | 'loading' | 'ready' | 'error';

type ContentState = {
  favouriteIds: number[];
  favouriteArticles: Record<number, Article>;
  favouriteUserId: number | null;
  favouriteLoadStatus: LoadStatus;
  favouriteStorageError: string | null;
  journalUserId: number | null;
  journalLoadStatus: LoadStatus;
  journalStorageError: string | null;
  journalEntries: Record<number, JournalEntry>;
  isLightMode: boolean;
  appearanceLoadStatus: LoadStatus;
  appearanceError: string | null;
};

type JournalMutationResult = {
  userId: number;
  articleId: number;
  entry: JournalEntry | null;
  cleanupWarning: string | null;
};

type JournalSaveArgs = {
  userId: number;
  articleId: number;
  entry: JournalEntry;
};

type JournalDeleteArgs = {
  userId: number;
  articleId: number;
};

const initialState: ContentState = {
  favouriteIds: [],
  favouriteArticles: {},
  favouriteUserId: null,
  favouriteLoadStatus: 'idle',
  favouriteStorageError: null,
  journalUserId: null,
  journalLoadStatus: 'idle',
  journalStorageError: null,
  journalEntries: {},
  isLightMode: false,
  appearanceLoadStatus: 'idle',
  appearanceError: null,
};

export const hydrateAppearance = createAsyncThunk<
  AppearanceMode,
  void,
  { rejectValue: string }
>('content/hydrateAppearance', async (_, { rejectWithValue }) => {
  try {
    return await appearanceStorage.get();
  } catch (error) {
    return rejectWithValue(
      `The saved appearance could not be restored. ${getAppearanceStorageErrorMessage(error)}`,
    );
  }
});

export const setAppearance = createAsyncThunk<
  AppearanceMode,
  AppearanceMode,
  { rejectValue: string }
>('content/setAppearance', async (mode, { rejectWithValue }) => {
  try {
    await appearanceStorage.set(mode);
    return mode;
  } catch (error) {
    return rejectWithValue(
      `The appearance changed for this session, but could not be saved. ${getAppearanceStorageErrorMessage(error)}`,
    );
  }
});

export const hydrateFavourites = createAsyncThunk<
  { userId: number; articles: Article[] },
  number,
  { rejectValue: string }
>('content/hydrateFavourites', async (userId, { rejectWithValue }) => {
  try {
    return {
      userId,
      articles: await favouriteStorage.get(userId),
    };
  } catch (error) {
    return rejectWithValue(
      `Saved favourites could not be restored. ${getFavouriteStorageErrorMessage(error)}`,
    );
  }
});

export const hydrateJournalEntries = createAsyncThunk<
  { userId: number; entries: Record<number, JournalEntry> },
  number,
  { rejectValue: string }
>('content/hydrateJournalEntries', async (userId, { rejectWithValue }) => {
  try {
    return {
      userId,
      entries: await journalStorage.get(userId),
    };
  } catch (error) {
    return rejectWithValue(
      `Your journal could not be restored. ${getJournalStorageErrorMessage(error)}`,
    );
  }
});

async function removePhotoIfUnreferenced(photoUrl: string): Promise<void> {
  if (!(await journalStorage.isPhotoReferenced(photoUrl))) {
    await journalPhotoStorage.deletePersistentPhoto(photoUrl);
  }
}

function getJournalMutationError(
  state: RootState,
  userId: number,
  articleId: number,
): string | null {
  const { auth, content } = state;
  if (auth.status !== 'authenticated' || auth.user.id !== userId) {
    return 'Sign in again before changing your personal journal.';
  }
  if (
    content.favouriteUserId !== userId ||
    content.favouriteLoadStatus !== 'ready' ||
    !content.favouriteIds.includes(articleId)
  ) {
    return 'Personal journal entries are only available for your saved favourite stories.';
  }
  if (
    content.journalUserId !== userId ||
    content.journalLoadStatus !== 'ready'
  ) {
    return (
      content.journalStorageError ??
      'Your journal is not ready yet. Please try again shortly.'
    );
  }
  return null;
}

export const saveJournalEntry = createAsyncThunk<
  JournalMutationResult,
  JournalSaveArgs,
  { state: RootState; rejectValue: string }
>(
  'content/saveJournalEntry',
  async ({ userId, articleId, entry }, { getState, rejectWithValue }) => {
    const mutationError = getJournalMutationError(getState(), userId, articleId);
    if (mutationError) return rejectWithValue(mutationError);

    const note = entry.note.trim();
    if (note.length > 500) {
      return rejectWithValue('Personal notes must be 500 characters or fewer.');
    }

    let photoUrl = entry.photoUrl;
    let newlyCopiedPhoto: string | null = null;
    if (photoUrl && !journalPhotoStorage.isPersistentPhotoUri(photoUrl)) {
      try {
        newlyCopiedPhoto = await journalPhotoStorage.copyToPersistentStorage(
          photoUrl,
          userId,
          articleId,
        );
        photoUrl = newlyCopiedPhoto;
      } catch (error) {
        return rejectWithValue(
          `The photo could not be saved. ${getJournalStorageErrorMessage(error)}`,
        );
      }
    }

    const normalizedEntry: JournalEntry = { note, photoUrl };
    let previousEntry: JournalEntry | undefined;
    try {
      if (note || photoUrl) {
        previousEntry = await journalStorage.upsert(
          userId,
          articleId,
          normalizedEntry,
        );
      } else {
        previousEntry = await journalStorage.delete(userId, articleId);
      }
    } catch (error) {
      if (newlyCopiedPhoto) {
        try {
          await removePhotoIfUnreferenced(newlyCopiedPhoto);
        } catch (cleanupError) {
          return rejectWithValue(
            `Your journal could not be saved. ${getJournalStorageErrorMessage(error)} The new photo could not be cleaned up: ${getJournalStorageErrorMessage(cleanupError)}`,
          );
        }
      }
      return rejectWithValue(
        `Your journal could not be saved. ${getJournalStorageErrorMessage(error)}`,
      );
    }

    let cleanupWarning: string | null = null;
    if (previousEntry?.photoUrl && previousEntry.photoUrl !== photoUrl) {
      try {
        await removePhotoIfUnreferenced(previousEntry.photoUrl);
      } catch (error) {
        cleanupWarning = `Your journal was saved, but its previous photo could not be removed. ${getJournalStorageErrorMessage(error)}`;
      }
    }

    return {
      userId,
      articleId,
      entry: note || photoUrl ? normalizedEntry : null,
      cleanupWarning,
    };
  },
);

export const deleteJournalEntry = createAsyncThunk<
  JournalMutationResult,
  JournalDeleteArgs,
  { state: RootState; rejectValue: string }
>(
  'content/deleteJournalEntry',
  async ({ userId, articleId }, { getState, rejectWithValue }) => {
    const mutationError = getJournalMutationError(getState(), userId, articleId);
    if (mutationError) return rejectWithValue(mutationError);

    let previousEntry: JournalEntry | undefined;
    try {
      previousEntry = await journalStorage.delete(userId, articleId);
    } catch (error) {
      return rejectWithValue(
        `Your journal entry could not be deleted. ${getJournalStorageErrorMessage(error)}`,
      );
    }

    let cleanupWarning: string | null = null;
    if (previousEntry?.photoUrl) {
      try {
        await removePhotoIfUnreferenced(previousEntry.photoUrl);
      } catch (error) {
        cleanupWarning = `Your journal entry was deleted, but its photo could not be removed. ${getJournalStorageErrorMessage(error)}`;
      }
    }

    return {
      userId,
      articleId,
      entry: null,
      cleanupWarning,
    };
  },
);

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {
    toggleFavouriteLocally(state, action: PayloadAction<Article>) {
      const { id } = action.payload;
      if (state.favouriteIds.includes(id)) {
        state.favouriteIds = state.favouriteIds.filter(
          (favouriteId) => favouriteId !== id,
        );
        delete state.favouriteArticles[id];
        return;
      }

      state.favouriteIds.push(id);
      state.favouriteArticles[id] = action.payload;
    },
    setFavouriteStorageError(state, action: PayloadAction<string | null>) {
      state.favouriteStorageError = action.payload;
    },
    setJournalStorageError(state, action: PayloadAction<string | null>) {
      state.journalStorageError = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(hydrateFavourites.pending, (state, action) => {
        state.favouriteIds = [];
        state.favouriteArticles = {};
        state.favouriteUserId = action.meta.arg;
        state.favouriteLoadStatus = 'loading';
        state.favouriteStorageError = null;
      })
      .addCase(hydrateFavourites.fulfilled, (state, action) => {
        if (state.favouriteUserId !== action.payload.userId) return;

        for (const article of action.payload.articles) {
          if (state.favouriteIds.includes(article.id)) continue;
          state.favouriteIds.push(article.id);
          state.favouriteArticles[article.id] = article;
        }
        state.favouriteLoadStatus = 'ready';
        state.favouriteStorageError = null;
      })
      .addCase(hydrateFavourites.rejected, (state, action) => {
        if (state.favouriteUserId !== action.meta.arg) return;
        state.favouriteLoadStatus = 'error';
        state.favouriteStorageError =
          action.payload ??
          'Saved favourites could not be restored. Please try again.';
      })
      .addCase(hydrateJournalEntries.pending, (state, action) => {
        state.journalUserId = action.meta.arg;
        state.journalLoadStatus = 'loading';
        state.journalStorageError = null;
        state.journalEntries = {};
      })
      .addCase(hydrateJournalEntries.fulfilled, (state, action) => {
        if (state.journalUserId !== action.payload.userId) return;
        state.journalEntries = action.payload.entries;
        state.journalLoadStatus = 'ready';
        state.journalStorageError = null;
      })
      .addCase(hydrateJournalEntries.rejected, (state, action) => {
        if (state.journalUserId !== action.meta.arg) return;
        state.journalLoadStatus = 'error';
        state.journalStorageError =
          action.payload ??
          'Your journal could not be restored. Please try again.';
      })
      .addCase(hydrateAppearance.pending, (state) => {
        state.appearanceLoadStatus = 'loading';
        state.appearanceError = null;
      })
      .addCase(hydrateAppearance.fulfilled, (state, action) => {
        state.isLightMode = action.payload === 'light';
        state.appearanceLoadStatus = 'ready';
        state.appearanceError = null;
      })
      .addCase(hydrateAppearance.rejected, (state, action) => {
        state.appearanceLoadStatus = 'error';
        state.appearanceError =
          action.payload ??
          'The saved appearance could not be restored. Please try again.';
      })
      .addCase(setAppearance.pending, (state, action) => {
        state.isLightMode = action.meta.arg === 'light';
        state.appearanceError = null;
      })
      .addCase(setAppearance.fulfilled, (state, action) => {
        state.isLightMode = action.payload === 'light';
        state.appearanceError = null;
      })
      .addCase(setAppearance.rejected, (state, action) => {
        state.appearanceError =
          action.payload ??
          'The appearance changed for this session, but could not be saved.';
      })
      .addCase(saveJournalEntry.pending, (state, action) => {
        if (state.journalUserId === action.meta.arg.userId) {
          state.journalStorageError = null;
        }
      })
      .addCase(saveJournalEntry.fulfilled, (state, action) => {
        if (state.journalUserId !== action.payload.userId) return;
        if (action.payload.entry) {
          state.journalEntries[action.payload.articleId] = action.payload.entry;
        } else {
          delete state.journalEntries[action.payload.articleId];
        }
        state.journalStorageError = action.payload.cleanupWarning;
      })
      .addCase(saveJournalEntry.rejected, (state, action) => {
        if (
          state.journalUserId !== action.meta.arg.userId ||
          state.journalLoadStatus !== 'ready'
        ) {
          return;
        }
        state.journalStorageError =
          action.payload ?? 'Your journal could not be saved. Please try again.';
      })
      .addCase(deleteJournalEntry.pending, (state, action) => {
        if (state.journalUserId === action.meta.arg.userId) {
          state.journalStorageError = null;
        }
      })
      .addCase(deleteJournalEntry.fulfilled, (state, action) => {
        if (state.journalUserId !== action.payload.userId) return;
        delete state.journalEntries[action.payload.articleId];
        state.journalStorageError = action.payload.cleanupWarning;
      })
      .addCase(deleteJournalEntry.rejected, (state, action) => {
        if (
          state.journalUserId !== action.meta.arg.userId ||
          state.journalLoadStatus !== 'ready'
        ) {
          return;
        }
        state.journalStorageError =
          action.payload ??
          'Your journal entry could not be deleted. Please try again.';
      })
      .addCase(signOut.pending, (state) => ({
        ...initialState,
        isLightMode: state.isLightMode,
        appearanceLoadStatus: state.appearanceLoadStatus,
        appearanceError: state.appearanceError,
      }));
  },
});

const {
  toggleFavouriteLocally,
  setFavouriteStorageError: setFavouriteStorageErrorAction,
} = contentSlice.actions;

export const toggleFavourite = createAsyncThunk<
  void,
  Article,
  { state: RootState; rejectValue: string }
>(
  'content/toggleFavourite',
  async (article, { getState, dispatch, rejectWithValue }) => {
    const state = getState();
    const auth = state.auth;
    const content = state.content;
    if (
      auth.status !== 'authenticated' ||
      content.favouriteUserId !== auth.user.id ||
      content.favouriteLoadStatus !== 'ready'
    ) {
      const message =
        content.favouriteStorageError ??
        'Saved favourites are not ready yet. Please try again shortly.';
      dispatch(setFavouriteStorageErrorAction(message));
      return rejectWithValue(message);
    }

    dispatch(toggleFavouriteLocally(article));
    const updatedContent = getState().content;
    const updatedArticles = updatedContent.favouriteIds.flatMap((id) => {
      const savedArticle = updatedContent.favouriteArticles[id];
      return savedArticle ? [savedArticle] : [];
    });

    try {
      await favouriteStorage.set(auth.user.id, updatedArticles);
      dispatch(setFavouriteStorageErrorAction(null));
    } catch (error) {
      const message = `Your favourite changed for this session, but could not be saved. ${getFavouriteStorageErrorMessage(error)}`;
      dispatch(setFavouriteStorageErrorAction(message));
      return rejectWithValue(message);
    }
  },
);

export const {
  setFavouriteStorageError,
  setJournalStorageError,
} = contentSlice.actions;

export default contentSlice.reducer;
