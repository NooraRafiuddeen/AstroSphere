import { Feather } from '@expo/vector-icons';
import type { Article } from '../types';
import { useState } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors, fonts, radius, shadows, spacing } from '../theme';

type ArticleCardProps = {
  article: Article;
  isFavourite: boolean;
  onPress: () => void;
  onToggleFavourite: () => void;
  journalEntry?: boolean;
  photoEntry?: boolean;
};

export function ArticleCard({
  article,
  isFavourite,
  onPress,
  onToggleFavourite,
  journalEntry = false,
  photoEntry = false,
}: ArticleCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.imageWrap}>
        {!imageFailed ? (
          <Image
            accessibilityLabel={`Space image for ${article.title}`}
            onError={() => setImageFailed(true)}
            resizeMode="cover"
            source={{ uri: article.imageUrl }}
            style={styles.image}
          />
        ) : (
          <View style={[styles.image, styles.imageFallback]}>
            <Feather color={colors.accent} name="globe" size={30} />
          </View>
        )}
        <View style={styles.category}>
          <Text style={styles.categoryText}>{article.category}</Text>
        </View>
        <Pressable
          accessibilityLabel={
            isFavourite ? 'Remove from favourites' : 'Add to favourites'
          }
          accessibilityRole="button"
          hitSlop={8}
          onPress={onToggleFavourite}
          style={styles.heart}
        >
          <Feather
            color={isFavourite ? colors.danger : colors.text}
            fill={isFavourite ? colors.danger : 'transparent'}
            name="heart"
            size={18}
          />
        </Pressable>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        style={styles.copy}
      >
        <Text numberOfLines={2} style={styles.title}>
          {article.title}
        </Text>
        <Text numberOfLines={2} style={styles.summary}>
          {article.summary}
        </Text>
        <View style={styles.metadata}>
          <View style={styles.sourceRow}>
            <Feather color={colors.accent} name="radio" size={13} />
            <Text numberOfLines={1} style={styles.source}>
              {article.source}
            </Text>
          </View>
          <Text style={styles.date}>{article.publishedAt}</Text>
        </View>
        {(journalEntry || photoEntry) && (
          <View style={styles.badges}>
            {journalEntry ? (
              <View style={styles.badge}>
                <Feather color={colors.accent} name="edit-3" size={12} />
                <Text style={styles.badgeText}>Note</Text>
              </View>
            ) : null}
            {photoEntry ? (
              <View style={styles.badge}>
                <Feather color={colors.accent} name="image" size={12} />
                <Text style={styles.badgeText}>Photo</Text>
              </View>
            ) : null}
          </View>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  imageWrap: { height: 168, position: 'relative' },
  image: { width: '100%', height: '100%' },
  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cardRaised,
  },
  category: {
    position: 'absolute',
    left: spacing.md,
    bottom: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(11, 17, 32, 0.82)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  categoryText: {
    color: colors.accent,
    fontFamily: fonts.bold,
    fontSize: 10,
    letterSpacing: 0.7,
  },
  heart: {
    position: 'absolute',
    right: spacing.md,
    top: spacing.md,
    width: 48,
    minHeight: 48,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(11, 17, 32, 0.82)',
  },
  copy: { padding: spacing.md, gap: spacing.xs },
  title: {
    color: colors.text,
    fontFamily: fonts.semibold,
    fontSize: 17,
    lineHeight: 24,
  },
  summary: {
    color: colors.secondaryText,
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 19,
  },
  metadata: {
    marginTop: spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  sourceRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, flex: 1 },
  source: { color: colors.text, fontFamily: fonts.medium, fontSize: 11 },
  date: { color: colors.mutedText, fontFamily: fonts.regular, fontSize: 10 },
  badges: { flexDirection: 'row', gap: spacing.xs, marginTop: spacing.xs },
  badge: {
    minHeight: 26,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.cardRaised,
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
  },
  badgeText: { color: colors.secondaryText, fontFamily: fonts.medium, fontSize: 11 },
});
