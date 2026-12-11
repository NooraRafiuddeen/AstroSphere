import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Article } from '../types';

const STORAGE_KEY_PREFIX = 'astrosphere.favourites.v1.';
const writeQueues = new Map<string, Promise<void>>();

function getStorageKey(userId: number): string {
  if (!Number.isSafeInteger(userId) || userId <= 0) {
    throw new Error('A valid user ID is required to access saved favourites.');
  }

  return `${STORAGE_KEY_PREFIX}${userId}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isArticle(value: unknown): value is Article {
  return (
    isRecord(value) &&
    typeof value.id === 'number' &&
    Number.isSafeInteger(value.id) &&
    value.id > 0 &&
    typeof value.title === 'string' &&
    typeof value.summary === 'string' &&
    typeof value.newsSite === 'string' &&
    typeof value.publishedAt === 'string' &&
    (typeof value.imageUrl === 'string' || value.imageUrl === null) &&
    typeof value.url === 'string'
  );
}

function uniqueArticles(articles: readonly Article[]): Article[] {
  const seenIds = new Set<number>();
  return articles.filter((article) => {
    if (seenIds.has(article.id)) return false;
    seenIds.add(article.id);
    return true;
  });
}

export const favouriteStorage = {
  async get(userId: number): Promise<Article[]> {
    const key = getStorageKey(userId);
    const pendingWrite = writeQueues.get(key);
    if (pendingWrite) await pendingWrite;

    const storedValue = await AsyncStorage.getItem(key);
    if (storedValue === null) return [];

    let parsedValue: unknown;
    try {
      parsedValue = JSON.parse(storedValue);
    } catch {
      throw new Error(
        'Saved favourites could not be read because their stored data is invalid. The data was left untouched.',
      );
    }

    if (!Array.isArray(parsedValue) || !parsedValue.every(isArticle)) {
      throw new Error(
        'Saved favourites have an unexpected format. The data was left untouched.',
      );
    }

    return uniqueArticles(parsedValue);
  },

  async set(userId: number, articles: readonly Article[]): Promise<void> {
    const key = getStorageKey(userId);
    const serialized = JSON.stringify(uniqueArticles(articles));
    const previousWrite = writeQueues.get(key) ?? Promise.resolve();
    const currentWrite = previousWrite
      .catch(() => undefined)
      .then(() => AsyncStorage.setItem(key, serialized));

    writeQueues.set(key, currentWrite);
    try {
      await currentWrite;
    } finally {
      if (writeQueues.get(key) === currentWrite) {
        writeQueues.delete(key);
      }
    }
  },
};

export function getFavouriteStorageErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.length > 0) {
    return error.message;
  }

  return 'The device storage operation failed. Please try again.';
}
