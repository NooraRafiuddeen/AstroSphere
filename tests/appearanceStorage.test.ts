import { beforeEach, describe, expect, it } from '@jest/globals';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { appearanceStorage } from '../src/storage/appearanceStorage';

describe('appearance preference storage', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('restores dark by default and persists a selected light appearance', async () => {
    await expect(appearanceStorage.get()).resolves.toBe('dark');

    await appearanceStorage.set('light');
    await expect(appearanceStorage.get()).resolves.toBe('light');
  });
});
