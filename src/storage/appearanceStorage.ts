import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'astrosphere.appearance.v1';
export type AppearanceMode = 'dark' | 'light';

export const appearanceStorage = {
  async get(): Promise<AppearanceMode> {
    const storedValue = await AsyncStorage.getItem(STORAGE_KEY);
    if (storedValue === null) return 'dark';
    if (storedValue === 'dark' || storedValue === 'light') return storedValue;

    throw new Error(
      'Saved appearance preference is invalid. The existing value was left untouched.',
    );
  },

  async set(mode: AppearanceMode): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEY, mode);
  },
};

export function getAppearanceStorageErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.length > 0) {
    return error.message;
  }

  return 'Your appearance preference could not be saved. Please try again.';
}
