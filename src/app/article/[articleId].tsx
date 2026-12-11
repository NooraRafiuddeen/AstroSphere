import { router, useLocalSearchParams } from 'expo-router';
import { ArticleDetailsScreen } from '../../features/articles/ArticleDetailsScreen';
import { EmptyState } from '../../components/StateViews';
import { Header } from '../../components/Header';
import { Screen } from '../../components/Screen';
import { journalRoute, parseArticleId, routes } from '../../navigation/routes';
import { mockArticles } from '../../services/mockArticles';
import { useAstroSphereState } from '../../store/astroSphereStore';
import { spacing } from '../../theme';

export default function ArticleRoute() {
  const { articleId: rawArticleId } =
    useLocalSearchParams<'/article/[articleId]'>();
  const articleId = parseArticleId(rawArticleId);
  const app = useAstroSphereState();
  const article = mockArticles.find((item) => item.id === articleId);

  if (!article) {
    return (
      <Screen contentStyle={{ paddingTop: spacing.xl }}>
        <Header onBack={() => router.replace(routes.home)} title="Story" />
        <EmptyState
          actionLabel="Go to Home"
          icon="alert-circle"
          message="This story is not available in the preview."
          onAction={() => router.replace(routes.home)}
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
