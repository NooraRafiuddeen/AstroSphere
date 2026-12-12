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
import { PersistenceNotice } from '../../components/PersistenceNotice';
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from '../../components/StateViews';
import { Screen } from '../../components/Screen';
import type { Article } from '../../types';
import { fonts, radius, shadows, spacing, type ThemeColors } from '../../theme';
import { formatPublishedAt } from '../../utils/formatPublishedAt';
import { useThemeStyles } from '../../theme/useThemeStyles';

type DiscoverScreenProps = {
  userName: string;
  articles: Article[];
  favouriteIds: number[];
  favouriteStorageError: string | null;
  isLoading: boolean;
  isRefreshing: boolean;
  errorMessage: string | null;
  isOffline: boolean;
  hasMore: boolean;
  isLoadingMore: boolean;
  onRefresh: () => void;
  onLoadMore: () => void;
  onOpenArticle: (articleId: number) => void;
  onToggleFavourite: (article: Article) => void;
  onOpenProfile: () => void;
};

export function DiscoverScreen({
  userName,
  articles,
  favouriteIds,
  favouriteStorageError,
  isLoading,
  isRefreshing,
  errorMessage,
  isOffline,
  hasMore,
  isLoadingMore,
  onRefresh,
  onLoadMore,
  onOpenArticle,
  onToggleFavourite,
  onOpenProfile,
}: DiscoverScreenProps) {
  const { colors, styles } = useThemeStyles(createStyles);
  const [failedFeaturedImageUrl, setFailedFeaturedImageUrl] =
    useState<string | null>(null);
  const featuredArticle = articles[0];
  const firstName = userName.split(' ')[0];
  const featuredImageUrl = featuredArticle?.imageUrl;
  const featuredImageAvailable =
    typeof featuredImageUrl === 'string' &&
    failedFeaturedImageUrl !== featuredImageUrl;

  return (
    <Screen
      contentStyle={styles.content}
      onRefresh={onRefresh}
      refreshing={isRefreshing}
    >
      <PersistenceNotice message={favouriteStorageError} />
      <View style={styles.topRow}>
        <View style={styles.greeting}>
          <Text style={styles.kicker}>GOOD EVENING</Text>
          <Text style={styles.hello}>
            Hello, {firstName} <Text style={styles.wave}>✦</Text>
          </Text>
        </View>
        <Pressable
          accessibilityLabel="Open profile"
          accessibilityRole="button"
          onPress={onOpenProfile}
          style={styles.avatar}
        >
          <Text style={styles.avatarText}>
            {firstName.slice(0, 1).toUpperCase()}
          </Text>
          <View style={styles.onlineDot} />
        </Pressable>
      </View>

      <View style={styles.headingRow}>
        <View style={styles.heading}>
          <Text style={styles.pageTitle}>Discover space</Text>
          <Text style={styles.pageSubtitle}>
            A universe of wonder, made for you.
          </Text>
        </View>
        <View style={styles.telescopeIcon}>
          <Feather color={colors.accent} name="star" size={19} />
        </View>
      </View>

      {!articles.length ? (
        isOffline ? (
          <ErrorState
            message="Connect to the internet to discover the latest space stories."
            onAction={onRefresh}
            title="You're offline"
          />
        ) : isLoading ? (
          <LoadingState
            message="Gathering the latest stories from the cosmos."
            title="Scanning the skies"
          />
        ) : isLoadingMore ? (
          <LoadingState
            message="Looking across more pages for astronomy-focused stories."
            title="Searching further into space"
          />
        ) : errorMessage ? (
          <ErrorState
            message={errorMessage}
            onAction={onRefresh}
            title="The signal got fuzzy"
          />
        ) : (
          <EmptyState
            actionLabel={hasMore ? 'Load more stories' : 'Refresh articles'}
            message={
              hasMore
                ? 'There were no astronomy-focused stories on this page. Search the next page.'
                : 'There are no astronomy-focused articles in the feed right now. Check back soon.'
            }
            onAction={hasMore ? onLoadMore : onRefresh}
            title={hasMore ? 'Looking deeper into space' : 'A quiet patch of space'}
          />
        )
      ) : (
        <>
          {isOffline ? (
            <View style={styles.statusBanner}>
              <Feather color={colors.accent} name="wifi-off" size={16} />
              <Text style={styles.statusText}>
                Offline · Showing the articles already loaded.
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={onRefresh}
                style={styles.retryButton}
              >
                <Text style={styles.retryText}>Retry</Text>
              </Pressable>
            </View>
          ) : null}
          {errorMessage ? (
            <View style={styles.statusBanner}>
              <Feather color={colors.danger} name="alert-circle" size={16} />
              <Text style={styles.statusText}>{errorMessage}</Text>
              <Button
                compact
                onPress={onRefresh}
                title="Retry"
                variant="secondary"
              />
            </View>
          ) : null}

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionEyebrow}>FEATURED STORY</Text>
            <View style={styles.liveTag}>
              <View style={styles.liveDot} />
              <Text style={styles.liveLabel}>FEATURED</Text>
            </View>
          </View>
          {featuredArticle ? (
            <View style={styles.featuredCard}>
              <Pressable
                accessibilityLabel={`Read ${featuredArticle.title}`}
                accessibilityRole="button"
                onPress={() => onOpenArticle(featuredArticle.id)}
                style={styles.featuredImageWrap}
              >
                {featuredImageAvailable ? (
                  <Image
                    accessibilityLabel={`Space image for ${featuredArticle.title}`}
                    onError={() =>
                      setFailedFeaturedImageUrl(featuredImageUrl)
                    }
                    resizeMode="cover"
                    source={{ uri: featuredImageUrl }}
                    style={styles.featuredImage}
                  />
                ) : (
                  <View style={[styles.featuredImage, styles.imageFallback]}>
                    <Feather color={colors.accent} name="globe" size={42} />
                  </View>
                )}
                <View style={styles.featuredShade} />
                <View style={styles.featuredCopy}>
                  <Text numberOfLines={3} style={styles.featuredTitle}>
                    {featuredArticle.title}
                  </Text>
                  <Text numberOfLines={2} style={styles.featuredSummary}>
                    {featuredArticle.summary}
                  </Text>
                  <Text style={styles.featuredMeta}>
                    {featuredArticle.newsSite} ·{' '}
                    {formatPublishedAt(featuredArticle.publishedAt)}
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
                onPress={() => onToggleFavourite(featuredArticle)}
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
          ) : null}

          {articles.length > 1 ? (
            <>
              <View style={styles.sectionHeader}>
                <View>
                  <Text style={styles.sectionTitle}>Latest discoveries</Text>
                  <Text style={styles.sectionHint}>
                    Fresh from across the cosmos
                  </Text>
                </View>
                <Feather
                  color={colors.secondaryText}
                  name="arrow-down-right"
                  size={18}
                />
              </View>
              {articles.slice(1).map((article) => (
                <ArticleCard
                  article={article}
                  isFavourite={favouriteIds.includes(article.id)}
                  key={article.id}
                  onPress={() => onOpenArticle(article.id)}
                  onToggleFavourite={() => onToggleFavourite(article)}
                />
              ))}
            </>
          ) : null}
          {hasMore ? (
            <Button
              loading={isLoadingMore}
              onPress={onLoadMore}
              title="Load more stories"
              variant="secondary"
            />
          ) : null}
        </>
      )}
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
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
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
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
  featuredImageWrap: { height: 268, position: 'relative' },
  featuredImage: { width: '100%', height: '100%' },
  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cardRaised,
  },
  featuredShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(5, 10, 23, 0.42)',
  },
  featuredCopy: {
    position: 'absolute',
    left: spacing.lg,
    right: 60,
    bottom: spacing.lg,
    gap: spacing.xs,
  },
  featuredTitle: { color: colors.white, fontFamily: fonts.bold, fontSize: 19, lineHeight: 25 },
  featuredSummary: {
    color: 'rgba(248, 250, 252, 0.84)',
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
  },
  featuredMeta: {
    color: 'rgba(248, 250, 252, 0.78)',
    fontFamily: fonts.medium,
    fontSize: 10,
  },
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
  sectionHint: {
    color: colors.secondaryText,
    fontFamily: fonts.regular,
    fontSize: 12,
    marginTop: spacing.xxs,
  },
  statusBanner: {
    minHeight: 48,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
  },
  statusText: {
    flex: 1,
    color: colors.secondaryText,
    fontFamily: fonts.regular,
    fontSize: 11,
    lineHeight: 16,
  },
  retryButton: {
    minHeight: 48,
    justifyContent: 'center',
    paddingHorizontal: spacing.xs,
  },
  retryText: { color: colors.accent, fontFamily: fonts.semibold, fontSize: 12 },
  });
}
