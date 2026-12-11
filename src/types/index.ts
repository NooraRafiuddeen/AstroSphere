export type Article = {
  id: number;
  title: string;
  summary: string;
  newsSite: string;
  publishedAt: string;
  imageUrl: string | null;
  url: string;
};

export type JournalEntry = {
  note: string;
  photoUrl: string | null;
};
