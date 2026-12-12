import { Directory, File, Paths } from 'expo-file-system';

const PHOTO_DIRECTORY_NAME = 'astrosphere-journal-photos';
const PHOTO_DIRECTORY = new Directory(Paths.document, PHOTO_DIRECTORY_NAME);

function getPhotoDirectoryUri(): string {
  return `${PHOTO_DIRECTORY.uri.replace(/\/+$/, '')}/`;
}

function createPhotoId(userId: number, articleId: number): string {
  return `${userId}-${articleId}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

export const journalPhotoStorage = {
  isPersistentPhotoUri(uri: string): boolean {
    return uri.startsWith(getPhotoDirectoryUri());
  },

  async copyToPersistentStorage(
    sourceUri: string,
    userId: number,
    articleId: number,
  ): Promise<string> {
    if (!PHOTO_DIRECTORY.exists) {
      PHOTO_DIRECTORY.create({ intermediates: true, idempotent: true });
    }

    const source = new File(sourceUri);
    const extension = /^\.[a-zA-Z0-9]{1,8}$/.test(source.extension)
      ? source.extension
      : '.jpg';
    const destination = new File(
      PHOTO_DIRECTORY,
      `${createPhotoId(userId, articleId)}${extension}`,
    );
    await source.copy(destination);
    return destination.uri;
  },

  async deletePersistentPhoto(uri: string): Promise<void> {
    if (!this.isPersistentPhotoUri(uri)) return;

    const file = new File(uri);
    if (file.exists) file.delete();
  },

  async resolveDisplayUri(uri: string): Promise<string> {
    return uri;
  },

  releaseDisplayUri(_uri: string): void {},
};
