import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Article } from '../types';

const API_BASE_URL = 'https://api.spaceflightnewsapi.net/v4/';

type ArticlePageResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Article[];
  sourceResultCount: number;
};

const ASTRONOMY_SEARCH_TERMS = [
  'astronomy',
  'astronomical',
  'planet',
  'planetary',
  'moon',
  'lunar',
  'solar system',
  'solar wind',
  'solar flare',
  'solar storm',
  'heliosphere',
  'star',
  'stars',
  'stellar',
  'galaxy',
  'galaxies',
  'galactic',
  'black hole',
  'nebula',
  'nebulae',
  'exoplanet',
  'asteroid',
  'comet',
  'telescope',
  'observatory',
  'cosmology',
  'astrophysics',
  'supernova',
  'sun',
  'mars',
  'jupiter',
  'saturn',
  'venus',
  'mercury',
  'uranus',
  'neptune',
  'pluto',
  'europa',
  'titan',
  'enceladus',
  'ganymede',
  'callisto',
  'spacecraft',
  'space probe',
  'space station',
  'space telescope',
  'rover',
  'lander',
  'orbiter',
  'satellite',
  'space exploration',
  'space mission',
  'launch vehicle',
  'spaceflight',
  'webb',
  'hubble',
  'chandra',
  'roman space telescope',
  'gaia',
  'tess',
  'kepler',
  'jwst',
  'bepicolombo',
  'europa clipper',
  'artemis',
  'orion',
  'starship',
  'spacex',
  'voyager',
  'new horizons',
  'parker solar probe',
  'osiris-rex',
  'dart mission',
] as const;

const ASTRONOMY_TOPIC_PATTERN =
  /\b(?:astronom(?:y|ical)|planet(?:s|ary)?|moon(?:s)?|lunar|solar system|solar wind|solar flares?|solar storms?|heliosphere|sun|star(?:s)?|stellar|galax(?:y|ies|ic)|black holes?|nebula(?:e|s)?|exoplanet(?:s)?|asteroid(?:s)?|comet(?:s)?|telescope(?:s)?|observator(?:y|ies)|cosmolog(?:y|ical)|astrophysic(?:s|al)|supernova(?:e|s)?|mars|jupiter|saturn|venus|mercury|uranus|neptune|pluto|europa|titan|enceladus|ganymede|callisto)\b/i;

const SPACE_EXPLORATION_PATTERN =
  /\b(?:spacecraft|space probe|space station|space telescope|space exploration|space mission|launch vehicle|spaceflight|satellite|rover|lander|orbiter|webb|hubble|chandra|roman space telescope|gaia|tess|kepler|jwst|bepicolombo|europa clipper|artemis|orion|starship|spacex|voyager|new horizons|parker solar probe|osiris-rex|dart mission)\b/i;

const AERONAUTICS_PATTERN =
  /\b(?:aviation|aeronautics|aerodynamics?|aircraft|airplane|airliner|aircraft engines?|jet engines?|turbofan|compressors?|turbines?|wind tunnels?)\b/i;

const AERONAUTICS_SERIES_PATTERN =
  /\b(?:beginner[’']s guide to aeronautics|aeronautics stem|nasa aeronautics)\b/i;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isRelevantArticle(article: Article): boolean {
  const content = `${article.title}\n${article.summary}`;
  const hasAstronomyTopic = ASTRONOMY_TOPIC_PATTERN.test(content);
  const hasSpaceExplorationTopic =
    SPACE_EXPLORATION_PATTERN.test(content);

  if (!hasAstronomyTopic && !hasSpaceExplorationTopic) {
    return false;
  }

  const titleHasSpaceContext = SPACE_EXPLORATION_PATTERN.test(article.title);
  const aviationFocusWithoutSpaceContext =
    !titleHasSpaceContext &&
    (AERONAUTICS_PATTERN.test(article.title) ||
      AERONAUTICS_SERIES_PATTERN.test(article.summary) ||
      (AERONAUTICS_PATTERN.test(article.summary) &&
        !ASTRONOMY_TOPIC_PATTERN.test(article.title)));

  return !aviationFocusWithoutSpaceContext;
}

function parseArticle(value: unknown): Article {
  if (!isRecord(value)) {
    throw new Error('The Spaceflight News API returned an invalid article.');
  }

  const {
    id,
    title,
    summary,
    image_url: imageUrl,
    news_site: newsSite,
    published_at: publishedAt,
    url,
  } = value;

  if (
    typeof id !== 'number' ||
    !Number.isSafeInteger(id) ||
    typeof title !== 'string' ||
    typeof summary !== 'string' ||
    (typeof imageUrl !== 'string' &&
      imageUrl !== null &&
      imageUrl !== undefined) ||
    typeof newsSite !== 'string' ||
    typeof publishedAt !== 'string' ||
    typeof url !== 'string'
  ) {
    throw new Error('The Spaceflight News API returned incomplete article data.');
  }

  return {
    id,
    title,
    summary,
    imageUrl: typeof imageUrl === 'string' && imageUrl.length > 0
      ? imageUrl
      : null,
    newsSite,
    publishedAt,
    url,
  };
}

function parseArticlePage(value: unknown): ArticlePageResponse {
  if (
    !isRecord(value) ||
    typeof value.count !== 'number' ||
    !Number.isSafeInteger(value.count) ||
    (typeof value.next !== 'string' && value.next !== null) ||
    (typeof value.previous !== 'string' && value.previous !== null) ||
    !Array.isArray(value.results)
  ) {
    throw new Error('The Spaceflight News API returned an invalid article page.');
  }

  const results = value.results.map(parseArticle);

  return {
    count: value.count,
    next: value.next,
    previous: value.previous,
    results: results.filter(isRelevantArticle),
    sourceResultCount: results.length,
  };
}

export const spaceflightNewsApi = createApi({
  reducerPath: 'spaceflightNewsApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  endpoints: (build) => ({
    getArticles: build.infiniteQuery<ArticlePageResponse, void, number>({
      infiniteQueryOptions: {
        initialPageParam: 0,
        getNextPageParam: (lastPage, _pages, lastPageParam) =>
          lastPage.next
            ? lastPageParam + lastPage.sourceResultCount
            : undefined,
      },
      query: ({ pageParam }) => ({
        url: 'articles/',
        params: {
          limit: 20,
          offset: pageParam,
          ordering: '-published_at',
          title_contains_one: ASTRONOMY_SEARCH_TERMS.join(','),
        },
      }),
      transformResponse: parseArticlePage,
    }),
    getArticle: build.query<Article, number>({
      query: (id) => `articles/${id}/`,
      transformResponse: parseArticle,
    }),
  }),
});

export const { useGetArticlesInfiniteQuery, useGetArticleQuery } =
  spaceflightNewsApi;

export function getSpaceflightErrorMessage(error: unknown): string {
  if (
    isRecord(error) &&
    typeof error.status === 'number' &&
    error.status === 404
  ) {
    return 'This story could not be found.';
  }

  if (isRecord(error) && typeof error.error === 'string') {
    return 'The discovery feed could not be reached. Check your connection and try again.';
  }

  if (isRecord(error) && typeof error.message === 'string') {
    return error.message;
  }

  return 'The discovery feed could not be loaded. Please try again.';
}
