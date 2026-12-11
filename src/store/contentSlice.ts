import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Article, JournalEntry } from '../types';
import {
  favouriteStorage,
  getFavouriteStorageErrorMessage,
} from '../storage/favouriteStorage';
import type { RootState } from './index';
import { signOut } from './authSlice';

type FavouriteLoadStatus = 'idle' | 'loading' | 'ready' | 'error';

type ContentState = {
  favouriteIds: number[];
  favouriteArticles: Record<number, Article>;
  favouriteUserId: number | null;
  favouriteLoadStatus: FavouriteLoadStatus;
  favouriteStorageError: string | null;
  journalEntries: Record<number, JournalEntry>;
  lightModePreview: boolean;
};

const initialState: ContentState = {
  favouriteIds: [],
  favouriteArticles: {},
  favouriteUserId: null,
  favouriteLoadStatus: 'idle',
  favouriteStorageError: null,
  journalEntries: {},
  lightModePreview: false,
};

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
    saveJournalEntry(
      state,
      action: PayloadAction<{ articleId: number; entry: JournalEntry }>,
    ) {
      state.journalEntries[action.payload.articleId] = action.payload.entry;
    },
    deleteJournalEntry(state, action: PayloadAction<number>) {
      delete state.journalEntries[action.payload];
    },
    setLightModePreview(state, action: PayloadAction<boolean>) {
      state.lightModePreview = action.payload;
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
        state.journalEntries = {};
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
      .addCase(signOut.pending, () => initialState);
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
  deleteJournalEntry,
  saveJournalEntry,
  setFavouriteStorageError,
  setLightModePreview,
} = contentSlice.actions;

export default contentSlice.reducer;
