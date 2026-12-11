import { router, useLocalSearchParams } from 'expo-router';
import { ArticleDetailsScreen } from '../../features/articles/ArticleDetailsScreen';
import { EmptyState } from '../../components/StateViews';
import { Header } from '../../components/Header';
import { Screen } from '../../components/Screen';
import { journalRoute } from '../../navigation/routes';
import { mockArticles } from '../../services/mockArticles';
import { useAstroSphereState } from '../../store/astroSphereStore';
import { spacing } from '../../theme';

export default function ArticleRoute() {
  const { articleId } = useLocalSearchParams<{ articleId: string }>();
  const app = useAstroSphereState();
  const article = mockArticles.find((item) => item.id === articleId);

  if (!article) {
    return (
      <Screen contentStyle={{ paddingTop: spacing.xl }}>
        <Header onBack={() => router.back()} title="Story" />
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
    <ArticleDetailsScreen
      article={article}
      isFavourite={app.favouriteIds.includes(article.id)}
      journalEntry={app.journalEntries[article.id]}
      onBack={() => router.back()}
      onOpenJournal={() => router.push(journalRoute(article.id))}
      onToggleFavourite={() => app.toggleFavourite(article.id)}
    />
  );
}
