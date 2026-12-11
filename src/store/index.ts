import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import contentReducer from './contentSlice';
import { spaceflightNewsApi } from '../services/spaceflightNewsApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    content: contentReducer,
    [spaceflightNewsApi.reducerPath]: spaceflightNewsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(spaceflightNewsApi.middleware),
  devTools: false,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
