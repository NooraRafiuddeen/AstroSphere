import {
  getCurrentUser,
  isUnauthorizedAuthError,
  refreshTokens,
} from './authApi';
import { authTokenStorage } from '../storage/authTokenStorage';
import type { AuthUser } from '../types/auth';

export async function restoreAuthSession(): Promise<AuthUser | null> {
  const tokens = await authTokenStorage.get();
  if (!tokens) return null;

  try {
    return await getCurrentUser(tokens.accessToken);
  } catch (error) {
    if (!isUnauthorizedAuthError(error)) throw error;
  }

  let refreshedTokens;
  try {
    refreshedTokens = await refreshTokens(tokens.refreshToken);
  } catch (error) {
    if (!isUnauthorizedAuthError(error)) throw error;
    await authTokenStorage.clear();
    return null;
  }

  await authTokenStorage.set(refreshedTokens);
  try {
    return await getCurrentUser(refreshedTokens.accessToken);
  } catch (error) {
    if (!isUnauthorizedAuthError(error)) throw error;
    await authTokenStorage.clear();
    return null;
  }
}
