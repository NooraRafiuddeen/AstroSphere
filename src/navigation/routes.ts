export const routes = {
  home: '/(tabs)',
  favourites: '/(tabs)/favourites',
  profile: '/(tabs)/profile',
  login: '/login',
  register: '/register',
} as const;

export function articleRoute(articleId: string) {
  return {
    pathname: '/article/[articleId]' as const,
    params: { articleId },
  };
}

export function journalRoute(articleId: string) {
  return {
    pathname: '/journal/[articleId]' as const,
    params: { articleId },
  };
}

export function parseArticleId(value: unknown): string | null {
  if (typeof value !== 'string') return null;

  const articleId = value.trim();
  return articleId.length > 0 ? articleId : null;
}
