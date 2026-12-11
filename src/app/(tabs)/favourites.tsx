import { router } from 'expo-router';
import { FavouritesScreen } from '../../features/favourites/FavouritesScreen';
import { articleRoute, routes } from '../../navigation/routes';
import { mockArticles } from '../../services/mockArticles';
import { useAstroSphereState } from '../../store/astroSphereStore';

export default function FavouritesRoute() {
  const app = useAstroSphereState();

  return (
    <FavouritesScreen
      articles={mockArticles}
      favouriteIds={app.favouriteIds}
      journalEntries={app.journalEntries}
      onExplore={() => router.navigate(routes.home)}
      onOpenArticle={(articleId) => router.push(articleRoute(articleId))}
      onToggleFavourite={app.toggleFavourite}
    />
  );
}
