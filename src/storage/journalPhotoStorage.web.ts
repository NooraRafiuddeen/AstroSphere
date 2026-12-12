const DATABASE_NAME = 'astrosphere-journal-photos';
const DATABASE_VERSION = 1;
const STORE_NAME = 'photos';
const PHOTO_URI_PREFIX = 'astrosphere-photo://';

function openDatabase(): Promise<IDBDatabase> {
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(
      new Error('This browser does not support persistent journal photos.'),
    );
  }

  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE_NAME, DATABASE_VERSION);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE_NAME);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('The photo database could not be opened.'));
  });
}

async function runTransaction<T>(
  mode: IDBTransactionMode,
  operation: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const database = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, mode);
    let result: T;
    let hasResult = false;
    let settled = false;

    const fail = (error: unknown) => {
      if (settled) return;
      settled = true;
      database.close();
      reject(error);
    };

    const request = operation(transaction.objectStore(STORE_NAME));
    request.onsuccess = () => {
      result = request.result;
      hasResult = true;
    };
    request.onerror = () =>
      fail(request.error ?? new Error('The photo database request failed.'));
    transaction.oncomplete = () => {
      if (settled) return;
      settled = true;
      database.close();
      if (hasResult) {
        resolve(result);
      } else {
        reject(new Error('The photo database transaction returned no result.'));
      }
    };
    transaction.onerror = () =>
      fail(transaction.error ?? new Error('The photo database transaction failed.'));
    transaction.onabort = () =>
      fail(transaction.error ?? new Error('The photo database transaction was cancelled.'));
  });
}

function createPhotoId(userId: number, articleId: number): string {
  return `photo-${userId}-${articleId}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

function getPhotoId(uri: string): string | null {
  return uri.startsWith(PHOTO_URI_PREFIX)
    ? uri.slice(PHOTO_URI_PREFIX.length)
    : null;
}

export const journalPhotoStorage = {
  isPersistentPhotoUri(uri: string): boolean {
    return getPhotoId(uri) !== null;
  },

  async copyToPersistentStorage(
    sourceUri: string,
    userId: number,
    articleId: number,
  ): Promise<string> {
    const response = await fetch(sourceUri);
    if (!response.ok) {
      throw new Error('The selected photo could not be read by this browser.');
    }

    const photoId = createPhotoId(userId, articleId);
    const blob = await response.blob();
    await runTransaction('readwrite', (store) =>
      store.put(blob, photoId),
    );
    return `${PHOTO_URI_PREFIX}${photoId}`;
  },

  async deletePersistentPhoto(uri: string): Promise<void> {
    const photoId = getPhotoId(uri);
    if (photoId === null) return;
    await runTransaction('readwrite', (store) => store.delete(photoId));
  },

  async resolveDisplayUri(uri: string): Promise<string> {
    const photoId = getPhotoId(uri);
    if (photoId === null) return uri;

    const blob = await runTransaction('readonly', (store) => store.get(photoId));
    if (!(blob instanceof Blob)) {
      throw new Error('The saved journal photo is no longer available.');
    }

    return URL.createObjectURL(blob);
  },

  releaseDisplayUri(uri: string): void {
    if (uri.startsWith('blob:')) URL.revokeObjectURL(uri);
  },
};
