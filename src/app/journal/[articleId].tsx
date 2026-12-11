import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { ConfirmationDialog } from '../../components/ConfirmationDialog';
import { EmptyState } from '../../components/StateViews';
import { Header } from '../../components/Header';
import { Screen } from '../../components/Screen';
import { JournalScreen } from '../../features/journal/JournalScreen';
import { articleRoute, parseArticleId, routes } from '../../navigation/routes';
import { mockArticles } from '../../services/mockArticles';
import { useAstroSphereState } from '../../store/astroSphereStore';
import { spacing } from '../../theme';

export default function JournalRoute() {
  const { articleId: rawArticleId } =
    useLocalSearchParams<'/journal/[articleId]'>();
  const articleId = parseArticleId(rawArticleId);
  const app = useAstroSphereState();
  const article = mockArticles.find((item) => item.id === articleId);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const isFavourite = articleId
    ? app.favouriteIds.includes(articleId)
    : false;

  if (!article || !isFavourite) {
    const returnToStory = () => {
      if (article) {
        router.replace(articleRoute(article.id));
      } else {
        router.replace(routes.home);
      }
    };

    return (
      <Screen contentStyle={{ paddingTop: spacing.xl }}>
        <Header onBack={returnToStory} title="Personal journal" />
        <EmptyState
          actionLabel={article ? 'Back to story' : 'Go to Home'}
          icon="alert-circle"
          message={
            article
              ? 'Save this story to your favourites before adding a journal entry.'
              : 'This story is not available in the preview.'
          }
          onAction={returnToStory}
          title={article ? 'Story not saved' : 'Story not found'}
        />
      </Screen>
    );
  }

  return (
    <>
      <JournalScreen
        article={article}
        initialEntry={app.journalEntries[article.id]}
        onBack={() => router.back()}
        onDelete={() => setConfirmDelete(true)}
        onSave={(entry) => app.saveJournalEntry(article.id, entry)}
      />
      <ConfirmationDialog
        confirmLabel="Delete entry"
        message="This removes your personal note and attached sample photo from this story."
        onCancel={() => setConfirmDelete(false)}
        onConfirm={() => {
          app.deleteJournalEntry(article.id);
          setConfirmDelete(false);
          router.back();
        }}
        title="Delete journal entry?"
        visible={confirmDelete}
      />
    </>
  );
}
