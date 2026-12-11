export const routes = {
  home: '/(tabs)',
  favourites: '/(tabs)/favourites',
  profile: '/(tabs)/profile',
  login: '/login',
  register: '/register',
} as const;

export function articleRoute(articleId: number) {
  return {
    pathname: '/article/[articleId]' as const,
    params: { articleId: String(articleId) },
  };
}

export function journalRoute(articleId: number) {
  return {
    pathname: '/journal/[articleId]' as const,
    params: { articleId: String(articleId) },
  };
}

export function parseArticleId(value: unknown): number | null {
  if (typeof value !== 'string') return null;

  const articleId = value.trim();
  if (!/^[1-9]\d*$/.test(articleId)) return null;

  const parsedId = Number(articleId);
  return Number.isSafeInteger(parsedId) ? parsedId : null;
}
