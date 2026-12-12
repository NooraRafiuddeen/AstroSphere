import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { ArticleCard } from '../../components/ArticleCard';
import { EmptyState } from '../../components/StateViews';
import { Screen } from '../../components/Screen';
import { PersistenceNotice } from '../../components/PersistenceNotice';
import { fonts, spacing, type ThemeColors } from '../../theme';
import { useThemeStyles } from '../../theme/useThemeStyles';
import type { Article, JournalEntry } from '../../types';

type FavouritesScreenProps = {
  favouriteArticles: Article[];
  journalEntries: Record<number, JournalEntry>;
  persistenceError: string | null;
  onOpenArticle: (articleId: number) => void;
  onToggleFavourite: (article: Article) => void;
  onExplore: () => void;
};

export function FavouritesScreen({
  favouriteArticles,
  journalEntries,
  persistenceError,
  onOpenArticle,
  onToggleFavourite,
  onExplore,
}: FavouritesScreenProps) {
  const { colors, styles } = useThemeStyles(createStyles);

  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.heading}>
        <View style={styles.headingIcon}>
          <Feather color={colors.danger} name="heart" size={18} />
        </View>
        <View style={styles.headingText}>
          <Text style={styles.title}>Your favourites</Text>
          <Text style={styles.subtitle}>
            {favouriteArticles.length
              ? `${favouriteArticles.length} stories saved for later`
              : 'Stories worth coming back to'}
          </Text>
        </View>
      </View>
      <PersistenceNotice message={persistenceError} />
      {favouriteArticles.length ? (
        favouriteArticles.map((article) => (
          <ArticleCard
            article={article}
            isFavourite
            journalEntry={Boolean(journalEntries[article.id]?.note)}
            key={article.id}
            onPress={() => onOpenArticle(article.id)}
            onToggleFavourite={() => onToggleFavourite(article)}
            photoEntry={Boolean(journalEntries[article.id]?.photoUrl)}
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

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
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
  });
}
