import AsyncStorage from '@react-native-async-storage/async-storage';
import type { JournalEntry } from '../types';

const STORAGE_KEY_PREFIX = 'astrosphere.journal.v1.';
const writeQueues = new Map<string, Promise<unknown>>();

type StoredJournalEntry = JournalEntry & {
  userId: number;
  articleId: number;
};

function getStorageKey(userId: number): string {
  if (!Number.isSafeInteger(userId) || userId <= 0) {
    throw new Error('A valid user ID is required to access your journal.');
  }

  return `${STORAGE_KEY_PREFIX}${userId}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseEntries(
  userId: number,
  storedValue: string | null,
): Record<number, JournalEntry> {
  if (storedValue === null) return {};

  let parsedValue: unknown;
  try {
    parsedValue = JSON.parse(storedValue);
  } catch {
    throw new Error(
      'Saved journal data is invalid. The existing data was left untouched.',
    );
  }

  if (!Array.isArray(parsedValue)) {
    throw new Error(
      'Saved journal data has an unexpected format. The existing data was left untouched.',
    );
  }

  const entries: Record<number, JournalEntry> = {};
  for (const value of parsedValue) {
    if (
      !isRecord(value) ||
      value.userId !== userId ||
      typeof value.articleId !== 'number' ||
      !Number.isSafeInteger(value.articleId) ||
      value.articleId <= 0 ||
      typeof value.note !== 'string' ||
      value.note.length > 500 ||
      (typeof value.photoUrl !== 'string' && value.photoUrl !== null) ||
      Object.prototype.hasOwnProperty.call(entries, value.articleId)
    ) {
      throw new Error(
        'Saved journal data has an unexpected format. The existing data was left untouched.',
      );
    }

    entries[value.articleId] = {
      note: value.note,
      photoUrl: value.photoUrl,
    };
  }

  return entries;
}

async function readEntries(userId: number): Promise<Record<number, JournalEntry>> {
  return parseEntries(userId, await AsyncStorage.getItem(getStorageKey(userId)));
}

async function enqueueWrite<T>(
  userId: number,
  operation: () => Promise<T>,
): Promise<T> {
  const key = getStorageKey(userId);
  const previousWrite = writeQueues.get(key) ?? Promise.resolve();
  const currentWrite = previousWrite.catch(() => undefined).then(operation);
  writeQueues.set(key, currentWrite);

  try {
    return await currentWrite;
  } finally {
    if (writeQueues.get(key) === currentWrite) {
      writeQueues.delete(key);
    }
  }
}

function serializeEntries(
  userId: number,
  entries: Record<number, JournalEntry>,
): string {
  const records: StoredJournalEntry[] = Object.entries(entries).map(
    ([articleId, entry]) => ({
      userId,
      articleId: Number(articleId),
      note: entry.note,
      photoUrl: entry.photoUrl,
    }),
  );
  return JSON.stringify(records);
}

export const journalStorage = {
  async get(userId: number): Promise<Record<number, JournalEntry>> {
    const pendingWrite = writeQueues.get(getStorageKey(userId));
    if (pendingWrite) await pendingWrite;
    return readEntries(userId);
  },

  async upsert(
    userId: number,
    articleId: number,
    entry: JournalEntry,
  ): Promise<JournalEntry | undefined> {
    return enqueueWrite(userId, async () => {
      const entries = await readEntries(userId);
      const previousEntry = entries[articleId];
      entries[articleId] = entry;
      await AsyncStorage.setItem(
        getStorageKey(userId),
        serializeEntries(userId, entries),
      );
      return previousEntry;
    });
  },

  async delete(
    userId: number,
    articleId: number,
  ): Promise<JournalEntry | undefined> {
    return enqueueWrite(userId, async () => {
      const entries = await readEntries(userId);
      const previousEntry = entries[articleId];
      delete entries[articleId];

      if (Object.keys(entries).length === 0) {
        await AsyncStorage.removeItem(getStorageKey(userId));
      } else {
        await AsyncStorage.setItem(
          getStorageKey(userId),
          serializeEntries(userId, entries),
        );
      }

      return previousEntry;
    });
  },

  async isPhotoReferenced(photoUrl: string): Promise<boolean> {
    const keys = (await AsyncStorage.getAllKeys()).filter((key) =>
      key.startsWith(STORAGE_KEY_PREFIX),
    );

    for (const key of keys) {
      const userId = Number(key.slice(STORAGE_KEY_PREFIX.length));
      if (!Number.isSafeInteger(userId) || userId <= 0) {
        throw new Error(
          'A saved journal could not be checked before photo cleanup. The photo was kept.',
        );
      }

      const pendingWrite = writeQueues.get(key);
      if (pendingWrite) await pendingWrite;

      const entries = await readEntries(userId);
      if (Object.values(entries).some((entry) => entry.photoUrl === photoUrl)) {
        return true;
      }
    }

    return false;
  },
};

export function getJournalStorageErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.length > 0) {
    return error.message;
  }

  return 'The device storage operation failed. Please try again.';
}
