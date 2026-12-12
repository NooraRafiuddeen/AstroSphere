import { describe, expect, it } from '@jest/globals';
import contentReducer, { hydrateFavourites } from '../src/store/contentSlice';
import type { Article } from '../src/types';

const article: Article = {
  id: 42,
  title: 'A new view of the cosmos',
  summary: 'A locally stored article used in reducer tests.',
  newsSite: 'AstroSphere Test',
  publishedAt: '2025-01-01T00:00:00Z',
  imageUrl: null,
  url: 'https://example.test/article',
};

describe('favourite reducer', () => {
  it('deduplicates article IDs while restoring saved favourites', () => {
    let state = contentReducer(
      undefined,
      hydrateFavourites.pending('favourites-load', 7),
    );
    state = contentReducer(
      state,
      hydrateFavourites.fulfilled(
        { userId: 7, articles: [article, article] },
        'favourites-load',
        7,
      ),
    );

    expect(state.favouriteIds).toEqual([article.id]);
  });

  it('adds an article once and removes it when toggled again', () => {
    const add = { type: 'content/toggleFavouriteLocally', payload: article };
    let state = contentReducer(undefined, add);

    expect(state.favouriteIds).toEqual([article.id]);
    expect(state.favouriteArticles[article.id]).toEqual(article);

    state = contentReducer(state, add);
    expect(state.favouriteIds).toEqual([]);
    expect(state.favouriteArticles[article.id]).toBeUndefined();
  });
});
