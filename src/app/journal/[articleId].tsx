import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { ConfirmationDialog } from '../../components/ConfirmationDialog';
import { EmptyState, ErrorState, LoadingState } from '../../components/StateViews';
import { Header } from '../../components/Header';
import { Screen } from '../../components/Screen';
import { JournalScreen } from '../../features/journal/JournalScreen';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';
import { articleRoute, parseArticleId, routes } from '../../navigation/routes';
import {
  getSpaceflightErrorMessage,
  useGetArticleQuery,
} from '../../services/spaceflightNewsApi';
import {
  deleteJournalEntry,
  saveJournalEntry,
} from '../../store/contentSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { spacing } from '../../theme';

export default function JournalRoute() {
  const { articleId: rawArticleId } =
    useLocalSearchParams<'/journal/[articleId]'>();
  const articleId = parseArticleId(rawArticleId);
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);
  const favouriteIds = useAppSelector((state) => state.content.favouriteIds);
  const journalEntries = useAppSelector((state) => state.content.journalEntries);
  const persistenceError = useAppSelector(
    (state) => state.content.journalStorageError,
  );
  const isFavourite =
    articleId !== null && favouriteIds.includes(articleId);
  const isOffline = useNetworkStatus();
  const { data: article, error, isLoading, refetch } = useGetArticleQuery(
    articleId ?? 0,
    { skip: articleId === null || !isFavourite },
  );
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (auth.status !== 'authenticated') return null;

  if (articleId === null || !isFavourite) {
    const returnToStory = () => {
      if (articleId !== null) {
        router.replace(articleRoute(articleId));
      } else {
        router.replace(routes.home);
      }
    };

    return (
      <Screen contentStyle={{ paddingTop: spacing.xl }}>
        <Header onBack={returnToStory} title="Personal journal" />
        <EmptyState
          actionLabel={articleId !== null ? 'Back to story' : 'Go to Home'}
          icon="alert-circle"
          message={
            articleId !== null
              ? 'Save this story to your favourites before adding a journal entry.'
              : 'The story ID in this link is invalid.'
          }
          onAction={returnToStory}
          title={articleId !== null ? 'Story not saved' : 'Story not found'}
        />
      </Screen>
    );
  }

  if (!article && isOffline) {
    return (
      <Screen contentStyle={{ paddingTop: spacing.xl }}>
        <Header onBack={() => router.back()} title="Personal journal" />
        <ErrorState
          message="Connect to the internet to load this saved story."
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
        <Header onBack={() => router.back()} title="Personal journal" />
        <LoadingState title="Opening your journal" />
      </Screen>
    );
  }

  if (!article && error) {
    return (
      <Screen contentStyle={{ paddingTop: spacing.xl }}>
        <Header onBack={() => router.back()} title="Personal journal" />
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
        <Header onBack={() => router.replace(routes.home)} title="Personal journal" />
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
    <>
      <JournalScreen
        article={article}
        initialEntry={journalEntries[article.id]}
        persistenceError={persistenceError}
        onBack={() => router.back()}
        onDelete={() => setConfirmDelete(true)}
        onSave={(entry) =>
          dispatch(
            saveJournalEntry({
              userId: auth.user.id,
              articleId: article.id,
              entry,
            }),
          )
            .unwrap()
            .then(() => undefined)
        }
      />
      <ConfirmationDialog
        confirmLabel="Delete entry"
        message="This removes your personal note and attached photo from this story."
        onCancel={() => setConfirmDelete(false)}
        onConfirm={() => {
          void dispatch(
            deleteJournalEntry({
              userId: auth.user.id,
              articleId: article.id,
            }),
          )
            .unwrap()
            .then(() => {
              setConfirmDelete(false);
              router.back();
            })
            .catch(() => {
              setConfirmDelete(false);
            });
        }}
        title="Delete journal entry?"
        visible={confirmDelete}
      />
    </>
  );
}
