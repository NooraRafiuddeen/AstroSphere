import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ArticleCard } from '../../components/ArticleCard';
import { Button } from '../../components/Button';
import { EmptyState, ErrorState, LoadingState } from '../../components/StateViews';
import { Screen } from '../../components/Screen';
import { mockArticles } from '../../services/mockArticles';
import { colors, fonts, radius, shadows, spacing } from '../../theme';
import type { HomePreviewState } from '../../types';

type DiscoverScreenProps = {
  userName: string;
  favouriteIds: string[];
  homePreviewState: HomePreviewState;
  onSetPreviewState: (state: HomePreviewState) => void;
  onOpenArticle: (articleId: string) => void;
  onToggleFavourite: (articleId: string) => void;
  onOpenProfile: () => void;
};

export function DiscoverScreen({
  userName,
  favouriteIds,
  homePreviewState,
  onSetPreviewState,
  onOpenArticle,
  onToggleFavourite,
  onOpenProfile,
}: DiscoverScreenProps) {
  const [featuredImageFailed, setFeaturedImageFailed] = useState(false);
  const featuredArticle = mockArticles[0];
  const firstName = userName.split(' ')[0];

  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.topRow}>
        <View style={styles.greeting}>
          <Text style={styles.kicker}>GOOD EVENING</Text>
          <Text style={styles.hello}>Hello, {firstName} <Text style={styles.wave}>✦</Text></Text>
        </View>
        <Pressable
          accessibilityLabel="Open profile"
          accessibilityRole="button"
          onPress={onOpenProfile}
          style={styles.avatar}
        >
          <Text style={styles.avatarText}>{firstName.slice(0, 1).toUpperCase()}</Text>
          <View style={styles.onlineDot} />
        </Pressable>
      </View>

      <View style={styles.headingRow}>
        <View style={styles.heading}>
          <Text style={styles.pageTitle}>Discover space</Text>
          <Text style={styles.pageSubtitle}>A universe of wonder, made for you.</Text>
        </View>
        <View style={styles.telescopeIcon}>
          <Feather color={colors.accent} name="star" size={19} />
        </View>
      </View>

      {homePreviewState === 'loading' ? (
        <View style={styles.stateWrap}>
          <LoadingState title="Scanning the skies" message="A fresh batch of discoveries is on its way." />
          <Button onPress={() => onSetPreviewState('loaded')} title="Show latest stories" variant="secondary" />
        </View>
      ) : homePreviewState === 'error' ? (
        <ErrorState
          message="We couldn't reach the discovery feed. Your saved stories are still here."
          onAction={() => onSetPreviewState('loaded')}
          title="The signal got fuzzy"
        />
      ) : homePreviewState === 'empty' ? (
        <EmptyState
          actionLabel="Explore all stories"
          message="There are no new stories in this preview right now. Check back soon for another cosmic discovery."
          onAction={() => onSetPreviewState('loaded')}
          title="A quiet patch of space"
        />
      ) : (
        <>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionEyebrow}>EDITOR’S PICK</Text>
            <View style={styles.liveTag}>
              <View style={styles.liveDot} />
              <Text style={styles.liveLabel}>FEATURED</Text>
            </View>
          </View>
          <View style={styles.featuredCard}>
            <Pressable
              accessibilityLabel={`Read ${featuredArticle.title}`}
              accessibilityRole="button"
              onPress={() => onOpenArticle(featuredArticle.id)}
              style={styles.featuredImageWrap}
            >
              {!featuredImageFailed ? (
                <Image
                  accessibilityLabel="Icy moon floating in deep space"
                  onError={() => setFeaturedImageFailed(true)}
                  resizeMode="cover"
                  source={{ uri: featuredArticle.imageUrl }}
                  style={styles.featuredImage}
                />
              ) : (
                <View style={[styles.featuredImage, styles.imageFallback]}>
                  <Feather color={colors.accent} name="globe" size={42} />
                </View>
              )}
              <View style={styles.featuredShade} />
              <View style={styles.featuredCopy}>
                <Text style={styles.featuredCategory}>{featuredArticle.category}</Text>
                <Text numberOfLines={3} style={styles.featuredTitle}>
                  {featuredArticle.title}
                </Text>
                <Text style={styles.featuredMeta}>
                  {featuredArticle.source}  ·  {featuredArticle.readTime}
                </Text>
              </View>
            </Pressable>
            <Pressable
              accessibilityLabel={
                favouriteIds.includes(featuredArticle.id)
                  ? 'Remove featured article from favourites'
                  : 'Save featured article'
              }
              accessibilityRole="button"
              onPress={() => onToggleFavourite(featuredArticle.id)}
              style={styles.featuredHeart}
            >
              <Feather
                color={
                  favouriteIds.includes(featuredArticle.id)
                    ? colors.danger
                    : colors.text
                }
                fill={
                  favouriteIds.includes(featuredArticle.id)
                    ? colors.danger
                    : 'transparent'
                }
                name="heart"
                size={18}
              />
            </Pressable>
          </View>

          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Latest discoveries</Text>
              <Text style={styles.sectionHint}>Fresh from across the cosmos</Text>
            </View>
            <Feather color={colors.secondaryText} name="arrow-down-right" size={18} />
          </View>
          {mockArticles.slice(1).map((article) => (
            <ArticleCard
              article={article}
              isFavourite={favouriteIds.includes(article.id)}
              key={article.id}
              onPress={() => onOpenArticle(article.id)}
              onToggleFavourite={() => onToggleFavourite(article.id)}
            />
          ))}
          <View style={styles.previewStates}>
            <Text style={styles.previewLabel}>PREVIEW STATES</Text>
            <View style={styles.previewButtons}>
              {(['loading', 'error', 'empty'] as const).map((state) => (
                <Pressable
                  accessibilityRole="button"
                  key={state}
                  onPress={() => onSetPreviewState(state)}
                  style={styles.previewButton}
                >
                  <Text style={styles.previewButtonText}>
                    {state[0].toUpperCase() + state.slice(1)}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: spacing.sm, gap: spacing.lg },
  topRow: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greeting: { gap: spacing.xxs },
  kicker: {
    color: colors.secondaryText,
    fontFamily: fonts.bold,
    fontSize: 10,
    letterSpacing: 1.4,
  },
  hello: { color: colors.text, fontFamily: fonts.semibold, fontSize: 17 },
  wave: { color: colors.accent, fontSize: 15 },
  avatar: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 23,
    backgroundColor: colors.cardRaised,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatarText: { color: colors.accent, fontFamily: fonts.semibold, fontSize: 15 },
  onlineDot: {
    position: 'absolute',
    right: 0,
    bottom: 1,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.success,
    borderWidth: 2,
    borderColor: colors.background,
  },
  headingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heading: { gap: spacing.xs },
  pageTitle: { color: colors.text, fontFamily: fonts.bold, fontSize: 27 },
  pageSubtitle: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 13 },
  telescopeIcon: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  sectionEyebrow: {
    color: colors.secondaryText,
    fontFamily: fonts.bold,
    fontSize: 10,
    letterSpacing: 1.25,
  },
  liveTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(124, 58, 237, 0.16)',
  },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.accent },
  liveLabel: { color: colors.accent, fontFamily: fonts.bold, fontSize: 9, letterSpacing: 0.6 },
  featuredCard: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: radius.lg,
    backgroundColor: colors.card,
    ...shadows.card,
  },
  featuredImageWrap: { height: 236, position: 'relative' },
  featuredImage: { width: '100%', height: '100%' },
  imageFallback: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.cardRaised },
  featuredShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(5, 10, 23, 0.28)',
  },
  featuredCopy: { position: 'absolute', left: spacing.lg, right: 60, bottom: spacing.lg, gap: spacing.xs },
  featuredCategory: { color: colors.accent, fontFamily: fonts.bold, fontSize: 10, letterSpacing: 1 },
  featuredTitle: { color: colors.white, fontFamily: fonts.bold, fontSize: 19, lineHeight: 25 },
  featuredMeta: { color: 'rgba(248, 250, 252, 0.78)', fontFamily: fonts.medium, fontSize: 11 },
  featuredHeart: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 48,
    minHeight: 48,
    borderRadius: 23,
    backgroundColor: 'rgba(11, 17, 32, 0.82)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: { color: colors.text, fontFamily: fonts.semibold, fontSize: 18 },
  sectionHint: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 12, marginTop: spacing.xxs },
  stateWrap: { gap: spacing.md },
  previewStates: { gap: spacing.sm, paddingTop: spacing.xs },
  previewLabel: { color: colors.mutedText, fontFamily: fonts.bold, fontSize: 9, letterSpacing: 1 },
  previewButtons: { flexDirection: 'row', gap: spacing.xs },
  previewButton: {
    minHeight: 48,
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  previewButtonText: { color: colors.secondaryText, fontFamily: fonts.medium, fontSize: 11 },
});
