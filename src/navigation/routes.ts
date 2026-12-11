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
