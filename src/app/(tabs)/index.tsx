import { router } from 'expo-router';
import { useEffect, useRef } from 'react';
import { DiscoverScreen } from '../../features/articles/DiscoverScreen';
import { articleRoute, routes } from '../../navigation/routes';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';
import {
  getSpaceflightErrorMessage,
  useGetArticlesInfiniteQuery,
} from '../../services/spaceflightNewsApi';
import { toggleFavourite } from '../../store/contentSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';

const MIN_INITIAL_ARTICLES = 20;
const MAX_INITIAL_PAGES = 5;

export default function DiscoverRoute() {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);
  const favouriteIds = useAppSelector((state) => state.content.favouriteIds);
  const favouriteStorageError = useAppSelector(
    (state) => state.content.favouriteStorageError,
  );
  const isOffline = useNetworkStatus();
  const wasOffline = useRef(false);
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetching,
    isLoading,
    refetch,
  } = useGetArticlesInfiniteQuery();
  const articles = data?.pages.flatMap((page) => page.results) ?? [];
  const pageCount = data?.pages.length ?? 0;

  useEffect(() => {
    if (wasOffline.current && !isOffline) {
      void refetch();
    }
    wasOffline.current = isOffline;
  }, [isOffline, refetch]);

  useEffect(() => {
    if (
      isOffline ||
      error ||
      !hasNextPage ||
      isFetchingNextPage ||
      articles.length >= MIN_INITIAL_ARTICLES ||
      pageCount >= MAX_INITIAL_PAGES
    ) {
      return;
    }

    void fetchNextPage();
  }, [
    articles.length,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isOffline,
    pageCount,
  ]);

  if (auth.status !== 'authenticated') return null;

  return (
    <DiscoverScreen
      articles={articles}
      errorMessage={error ? getSpaceflightErrorMessage(error) : null}
      favouriteStorageError={favouriteStorageError}
      favouriteIds={favouriteIds}
      hasMore={hasNextPage ?? false}
      isLoading={isLoading}
      isLoadingMore={isFetchingNextPage}
      isOffline={isOffline}
      isRefreshing={isFetching}
      onOpenArticle={(articleId) => router.push(articleRoute(articleId))}
      onOpenProfile={() => router.navigate(routes.profile)}
      onLoadMore={() => {
        void fetchNextPage();
      }}
      onRefresh={() => {
        void refetch();
      }}
      onToggleFavourite={(article) => {
        void dispatch(toggleFavourite(article));
      }}
      userName={auth.user.firstName}
    />
  );
}
