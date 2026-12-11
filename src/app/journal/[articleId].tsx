import { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { ConfirmationDialog } from '../../components/ConfirmationDialog';
import { EmptyState } from '../../components/StateViews';
import { Header } from '../../components/Header';
import { Screen } from '../../components/Screen';
import { JournalScreen } from '../../features/journal/JournalScreen';
import { mockArticles } from '../../services/mockArticles';
import { useAstroSphereState } from '../../store/astroSphereStore';
import { spacing } from '../../theme';

export default function JournalRoute() {
  const { articleId } = useLocalSearchParams<{ articleId: string }>();
  const app = useAstroSphereState();
  const article = mockArticles.find((item) => item.id === articleId);
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!article) {
    return (
      <Screen contentStyle={{ paddingTop: spacing.xl }}>
        <Header onBack={() => router.back()} title="Personal journal" />
        <EmptyState
          actionLabel="Go back"
          icon="alert-circle"
          message="This story is not available in the preview."
          onAction={() => router.back()}
          title="Story not found"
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
