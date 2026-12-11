import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  getAuthErrorMessage,
  login as loginWithDummyJson,
  register as registerWithDummyJson,
} from '../services/authApi';
import { restoreAuthSession } from '../services/authSession';
import { authTokenStorage } from '../storage/authTokenStorage';
import type { AuthState, AuthUser } from '../types/auth';

type ThunkError = {
  rejectValue: string;
};

export const restoreAuth = createAsyncThunk<AuthUser | null, void, ThunkError>(
  'auth/restore',
  async (_, { rejectWithValue }) => {
    try {
      return await restoreAuthSession();
    } catch (error) {
      return rejectWithValue(getAuthErrorMessage(error));
    }
  },
);

export const signIn = createAsyncThunk<
  AuthUser,
  { username: string; password: string },
  ThunkError
>('auth/signIn', async ({ username, password }, { rejectWithValue }) => {
  try {
    const result = await loginWithDummyJson(username, password);
    await authTokenStorage.set(result.tokens);
    return result.user;
  } catch (error) {
    return rejectWithValue(getAuthErrorMessage(error));
  }
});

export const registerAccount = createAsyncThunk<
  void,
  { fullName: string; username: string; password: string },
  ThunkError
>(
  'auth/register',
  async ({ fullName, username, password }, { rejectWithValue }) => {
    try {
      await registerWithDummyJson({ fullName, username, password });
    } catch (error) {
      return rejectWithValue(getAuthErrorMessage(error));
    }
  },
);

export const signOut = createAsyncThunk<void, void, ThunkError>(
  'auth/signOut',
  async (_, { rejectWithValue }) => {
    try {
      await authTokenStorage.clear();
    } catch (error) {
      return rejectWithValue(
        `You have been signed out of this session, but the saved token could not be cleared. ${getAuthErrorMessage(error)}`,
      );
    }
  },
);

function createInitialState(): AuthState {
  return {
    status: 'restoring',
    user: null,
    feedback: null,
  };
}

const authSlice = createSlice({
  name: 'auth',
  initialState: createInitialState(),
  reducers: {
    clearAuthFeedback(state): AuthState {
      if (state.status === 'unauthenticated') {
        return { status: 'unauthenticated', user: null, feedback: null };
      }
      return state;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(restoreAuth.pending, () => ({
        status: 'restoring',
        user: null,
        feedback: null,
      }))
      .addCase(restoreAuth.fulfilled, (_state, action) =>
        action.payload
          ? {
              status: 'authenticated',
              user: action.payload,
              feedback: null,
            }
          : {
              status: 'unauthenticated',
              user: null,
              feedback: null,
            },
      )
      .addCase(restoreAuth.rejected, (_state, action) => ({
        status: 'unauthenticated',
        user: null,
        feedback: {
          kind: 'error',
          message: `We couldn't restore your saved session. ${action.payload ?? action.error.message ?? 'Please sign in again.'}`,
        },
      }))
      .addCase(signIn.fulfilled, (_state, action) => ({
        status: 'authenticated',
        user: action.payload,
        feedback: null,
      }))
      .addCase(signIn.rejected, (_state, action) => ({
        status: 'unauthenticated',
        user: null,
        feedback: {
          kind: 'error',
          message: action.payload ?? action.error.message ?? 'Sign in failed.',
        },
      }))
      .addCase(registerAccount.fulfilled, () => ({
        status: 'unauthenticated',
        user: null,
        feedback: {
          kind: 'success',
          message:
            "DummyJSON accepted the simulated registration, but it doesn't save new accounts. Sign in with an existing DummyJSON demo account instead.",
        },
      }))
      .addCase(signOut.pending, () => ({
        status: 'unauthenticated',
        user: null,
        feedback: null,
      }))
      .addCase(signOut.rejected, (_state, action) => ({
        status: 'unauthenticated',
        user: null,
        feedback: {
          kind: 'error',
          message: action.payload ?? action.error.message ?? 'Sign out failed.',
        },
      }));
  },
});

export const { clearAuthFeedback } = authSlice.actions;
export default authSlice.reducer;
