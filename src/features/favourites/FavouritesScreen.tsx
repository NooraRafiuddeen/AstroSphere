import { Feather } from '@expo/vector-icons';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { ArticleCard } from '../../components/ArticleCard';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/StateViews';
import { Screen } from '../../components/Screen';
import { useGetArticleQuery, getSpaceflightErrorMessage } from '../../services/spaceflightNewsApi';
import { colors, fonts, radius, spacing } from '../../theme';
import type { JournalEntry } from '../../types';

type FavouritesScreenProps = {
  favouriteIds: number[];
  journalEntries: Record<number, JournalEntry>;
  isOffline: boolean;
  onOpenArticle: (articleId: number) => void;
  onToggleFavourite: (articleId: number) => void;
  onExplore: () => void;
};

type FavouriteArticleProps = {
  articleId: number;
  journalEntry?: JournalEntry;
  isOffline: boolean;
  onOpenArticle: (articleId: number) => void;
  onToggleFavourite: (articleId: number) => void;
};

function FavouriteArticle({
  articleId,
  journalEntry,
  isOffline,
  onOpenArticle,
  onToggleFavourite,
}: FavouriteArticleProps) {
  const { data: article, error, isLoading, refetch } =
    useGetArticleQuery(articleId);

  if (article) {
    return (
      <ArticleCard
        article={article}
        isFavourite
        journalEntry={Boolean(journalEntry?.note)}
        onPress={() => onOpenArticle(article.id)}
        onToggleFavourite={() => onToggleFavourite(article.id)}
        photoEntry={Boolean(journalEntry?.photoUrl)}
      />
    );
  }

  if (isLoading) {
    return (
      <View style={styles.stateCard}>
        <ActivityIndicator color={colors.accent} />
        <Text style={styles.stateText}>Loading saved story</Text>
      </View>
    );
  }

  return (
    <View style={styles.stateCard}>
      <Text style={styles.stateText}>
        {isOffline
          ? 'Connect to the internet to load this saved story.'
          : error
            ? getSpaceflightErrorMessage(error)
            : 'This saved story is currently unavailable.'}
      </Text>
      <Button
        compact
        icon="refresh-cw"
        onPress={() => {
          void refetch();
        }}
        title="Retry"
        variant="secondary"
      />
    </View>
  );
}

export function FavouritesScreen({
  favouriteIds,
  journalEntries,
  isOffline,
  onOpenArticle,
  onToggleFavourite,
  onExplore,
}: FavouritesScreenProps) {
  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.heading}>
        <View style={styles.headingIcon}>
          <Feather color={colors.danger} name="heart" size={18} />
        </View>
        <View style={styles.headingText}>
          <Text style={styles.title}>Your favourites</Text>
          <Text style={styles.subtitle}>
            {favouriteIds.length
              ? `${favouriteIds.length} stories saved for later`
              : 'Stories worth coming back to'}
          </Text>
        </View>
      </View>
      {favouriteIds.length ? (
        favouriteIds.map((articleId) => (
          <FavouriteArticle
            articleId={articleId}
            isOffline={isOffline}
            journalEntry={journalEntries[articleId]}
            key={articleId}
            onOpenArticle={onOpenArticle}
            onToggleFavourite={onToggleFavourite}
          />
        ))
      ) : (
        <EmptyState
          actionLabel="Explore articles"
          icon="heart"
          message="Save a story that sparks your curiosity and it will be waiting here."
          onAction={onExplore}
          title="Your collection starts here"
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: spacing.xl },
  heading: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  headingIcon: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: 'rgba(251, 113, 133, 0.12)',
  },
  headingText: { gap: spacing.xxs },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 23 },
  subtitle: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 12 },
  stateCard: {
    minHeight: 112,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  stateText: {
    color: colors.secondaryText,
    fontFamily: fonts.regular,
    fontSize: 12,
    textAlign: 'center',
  },
});
