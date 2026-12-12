import { router, useLocalSearchParams } from 'expo-router';
import { EmptyState, ErrorState, LoadingState } from '../../components/StateViews';
import { Header } from '../../components/Header';
import { Screen } from '../../components/Screen';
import { ArticleDetailsScreen } from '../../features/articles/ArticleDetailsScreen';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';
import { journalRoute, parseArticleId, routes } from '../../navigation/routes';
import {
  getSpaceflightErrorMessage,
  useGetArticleQuery,
} from '../../services/spaceflightNewsApi';
import { toggleFavourite } from '../../store/contentSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { spacing } from '../../theme';

export default function ArticleRoute() {
  const { articleId: rawArticleId } =
    useLocalSearchParams<'/article/[articleId]'>();
  const articleId = parseArticleId(rawArticleId);
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);
  const favouriteIds = useAppSelector((state) => state.content.favouriteIds);
  const favouriteStorageError = useAppSelector(
    (state) => state.content.favouriteStorageError,
  );
  const journalStorageError = useAppSelector(
    (state) => state.content.journalStorageError,
  );
  const journalEntries = useAppSelector((state) => state.content.journalEntries);
  const isOffline = useNetworkStatus();
  const { data: article, error, isLoading, refetch } = useGetArticleQuery(
    articleId ?? 0,
    { skip: articleId === null },
  );

  if (auth.status !== 'authenticated') return null;

  if (articleId === null) {
    return (
      <Screen contentStyle={{ paddingTop: spacing.xl }}>
        <Header onBack={() => router.replace(routes.home)} title="Story" />
        <EmptyState
          actionLabel="Go to Home"
          icon="alert-circle"
          message="The story ID in this link is invalid."
          onAction={() => router.replace(routes.home)}
          title="Story not found"
        />
      </Screen>
    );
  }

  if (!article && isOffline) {
    return (
      <Screen contentStyle={{ paddingTop: spacing.xl }}>
        <Header onBack={() => router.back()} title="Story" />
        <ErrorState
          message="Connect to the internet to load this article."
          onAction={() => {
            void refetch();
          }}
          title="You're offline"
        />
      </Screen>
    );
  }

  if (!article && isLoading) {
    return (
      <Screen contentStyle={{ paddingTop: spacing.xl }}>
        <Header onBack={() => router.back()} title="Story" />
        <LoadingState title="Opening the story" />
      </Screen>
    );
  }

  if (!article && error) {
    return (
      <Screen contentStyle={{ paddingTop: spacing.xl }}>
        <Header onBack={() => router.back()} title="Story" />
        <ErrorState
          message={getSpaceflightErrorMessage(error)}
          onAction={() => {
            void refetch();
          }}
          title="The story could not be loaded"
        />
      </Screen>
    );
  }

  if (!article) {
    return (
      <Screen contentStyle={{ paddingTop: spacing.xl }}>
        <Header onBack={() => router.replace(routes.home)} title="Story" />
        <EmptyState
          actionLabel="Go to Home"
          icon="alert-circle"
          message="This story is not available in the Spaceflight News feed."
          onAction={() => router.replace(routes.home)}
          title="Story not found"
        />
      </Screen>
    );
  }

  return (
    <ArticleDetailsScreen
      article={article}
      isFavourite={favouriteIds.includes(article.id)}
      persistenceError={favouriteStorageError ?? journalStorageError}
      journalEntry={journalEntries[article.id]}
      onBack={() => router.back()}
      onOpenJournal={() => router.push(journalRoute(article.id))}
      onToggleFavourite={() => {
        void dispatch(toggleFavourite(article));
      }}
    />
  );
}
