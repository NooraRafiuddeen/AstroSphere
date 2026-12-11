import { router } from 'expo-router';
import { FavouritesScreen } from '../../features/favourites/FavouritesScreen';
import { articleRoute, routes } from '../../navigation/routes';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';
import { toggleFavourite } from '../../store/contentSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';

export default function FavouritesRoute() {
  const dispatch = useAppDispatch();
  const favouriteIds = useAppSelector((state) => state.content.favouriteIds);
  const journalEntries = useAppSelector((state) => state.content.journalEntries);
  const isOffline = useNetworkStatus();

  return (
    <FavouritesScreen
      favouriteIds={favouriteIds}
      journalEntries={journalEntries}
      isOffline={isOffline}
      onExplore={() => router.navigate(routes.home)}
      onOpenArticle={(articleId) => router.push(articleRoute(articleId))}
      onToggleFavourite={(articleId) =>
        dispatch(toggleFavourite(articleId))
      }
    />
  );
}
