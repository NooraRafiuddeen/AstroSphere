import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { JournalEntry } from '../types';
import { signOut } from './authSlice';

type ContentState = {
  favouriteIds: number[];
  journalEntries: Record<number, JournalEntry>;
  lightModePreview: boolean;
};

const initialState: ContentState = {
  favouriteIds: [],
  journalEntries: {},
  lightModePreview: false,
};

const contentSlice = createSlice({
  name: 'content',
  initialState,
  reducers: {
    toggleFavourite(state, action: PayloadAction<number>) {
      state.favouriteIds = state.favouriteIds.includes(action.payload)
        ? state.favouriteIds.filter((id) => id !== action.payload)
        : [...state.favouriteIds, action.payload];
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
    builder.addCase(signOut.pending, () => initialState);
  },
});

export const {
  deleteJournalEntry,
  saveJournalEntry,
  setLightModePreview,
  toggleFavourite,
} = contentSlice.actions;

export default contentSlice.reducer;
