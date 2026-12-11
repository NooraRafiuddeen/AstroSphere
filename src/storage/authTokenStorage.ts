import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import type { AuthTokens } from '../types/auth';

const TOKEN_STORAGE_KEY = 'astrosphere.auth.tokens';

let webTokens: AuthTokens | null = null;

function parseTokens(value: string): AuthTokens | null {
  try {
    const parsed: unknown = JSON.parse(value);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      !Array.isArray(parsed) &&
      'accessToken' in parsed &&
      typeof parsed.accessToken === 'string' &&
      parsed.accessToken.length > 0 &&
      'refreshToken' in parsed &&
      typeof parsed.refreshToken === 'string' &&
      parsed.refreshToken.length > 0
    ) {
      return {
        accessToken: parsed.accessToken,
        refreshToken: parsed.refreshToken,
      };
    }
  } catch {
    return null;
  }
  return null;
}

export const authTokenStorage = {
  async get(): Promise<AuthTokens | null> {
    if (Platform.OS === 'web') return webTokens;

    const storedValue = await SecureStore.getItemAsync(TOKEN_STORAGE_KEY);
    if (storedValue === null) return null;

    const tokens = parseTokens(storedValue);
    if (!tokens) {
      await SecureStore.deleteItemAsync(TOKEN_STORAGE_KEY);
    }
    return tokens;
  },

  async set(tokens: AuthTokens): Promise<void> {
    if (Platform.OS === 'web') {
      webTokens = tokens;
      return;
    }

    await SecureStore.setItemAsync(
      TOKEN_STORAGE_KEY,
      JSON.stringify(tokens),
    );
  },

  async clear(): Promise<void> {
    if (Platform.OS === 'web') {
      webTokens = null;
      return;
    }

    await SecureStore.deleteItemAsync(TOKEN_STORAGE_KEY);
  },
};
