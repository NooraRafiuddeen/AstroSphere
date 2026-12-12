import { router } from 'expo-router';
import { FavouritesScreen } from '../../features/favourites/FavouritesScreen';
import { articleRoute, routes } from '../../navigation/routes';
import { toggleFavourite } from '../../store/contentSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';

export default function FavouritesRoute() {
  const dispatch = useAppDispatch();
  const favouriteIds = useAppSelector((state) => state.content.favouriteIds);
  const savedArticles = useAppSelector(
    (state) => state.content.favouriteArticles,
  );
  const favouriteStorageError = useAppSelector(
    (state) => state.content.favouriteStorageError,
  );
  const journalStorageError = useAppSelector(
    (state) => state.content.journalStorageError,
  );
  const journalEntries = useAppSelector((state) => state.content.journalEntries);
  const favouriteArticles = favouriteIds.flatMap((articleId) => {
    const article = savedArticles[articleId];
    return article ? [article] : [];
  });

  return (
    <FavouritesScreen
      favouriteArticles={favouriteArticles}
      journalEntries={journalEntries}
      persistenceError={favouriteStorageError ?? journalStorageError}
      onExplore={() => router.navigate(routes.home)}
      onOpenArticle={(articleId) => router.push(articleRoute(articleId))}
      onToggleFavourite={(article) => {
        void dispatch(toggleFavourite(article));
      }}
    />
  );
}
