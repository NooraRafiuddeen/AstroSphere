import { router } from 'expo-router';
import { DiscoverScreen } from '../../features/articles/DiscoverScreen';
import { articleRoute, routes } from '../../navigation/routes';
import { useAstroSphereState } from '../../store/astroSphereStore';

export default function DiscoverRoute() {
  const app = useAstroSphereState();

  if (app.auth.status !== 'authenticated') return null;

  return (
    <DiscoverScreen
      favouriteIds={app.favouriteIds}
      homePreviewState={app.homePreviewState}
      onOpenArticle={(articleId) => router.push(articleRoute(articleId))}
      onOpenProfile={() => router.navigate(routes.profile)}
      onSetPreviewState={app.setHomePreviewState}
      onToggleFavourite={app.toggleFavourite}
      userName={app.auth.user.firstName}
    />
  );
}
