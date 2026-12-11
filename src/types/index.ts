export type HomePreviewState = 'loaded' | 'loading' | 'error' | 'empty';

export type Article = {
  id: string;
  title: string;
  summary: string;
  source: string;
  publishedAt: string;
  imageUrl: string;
  category: string;
  readTime: string;
  url: string;
};

export type JournalEntry = {
  note: string;
  photoUrl: string | null;
};
