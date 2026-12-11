import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Button } from '../../components/Button';
import { Header } from '../../components/Header';
import { Screen } from '../../components/Screen';
import type { Article, JournalEntry } from '../../types';
import { colors, fonts, radius, spacing } from '../../theme';

type ArticleDetailsScreenProps = {
  article: Article;
  isFavourite: boolean;
  journalEntry?: JournalEntry;
  onBack: () => void;
  onToggleFavourite: () => void;
  onOpenJournal: () => void;
};

export function ArticleDetailsScreen({
  article,
  isFavourite,
  journalEntry,
  onBack,
  onToggleFavourite,
  onOpenJournal,
}: ArticleDetailsScreenProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [publisherError, setPublisherError] = useState('');

  function openPublisher() {
    setPublisherError('');
    Linking.openURL(article.url).catch(() => {
      setPublisherError('The publisher link could not be opened on this device.');
    });
  }

  return (
    <Screen contentStyle={styles.content}>
      <Header onBack={onBack} title="Story" />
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
            <Feather color={colors.accent} name="globe" size={44} />
          </View>
        )}
        <View style={styles.imageBadge}>
          <Feather color={colors.accent} name="radio" size={13} />
          <Text style={styles.imageBadgeText}>{article.category}</Text>
        </View>
      </View>

      <View style={styles.metadata}>
        <View style={styles.source}>
          <Feather color={colors.accent} name="bookmark" size={14} />
          <Text style={styles.sourceText}>{article.source}</Text>
        </View>
        <Text style={styles.date}>{article.publishedAt}</Text>
      </View>

      <Text style={styles.title}>{article.title}</Text>
      <Text style={styles.summary}>{article.summary}</Text>

      <View style={styles.detailCard}>
        <Text style={styles.sectionHeading}>A little more about this story</Text>
        <Text style={styles.body}>
          {article.summary} Researchers continue to compare observations from
          across the solar system, revealing new details about the worlds that
          share our cosmic neighborhood. This preview keeps the story summary
          local; the full article opens at its original publisher.
        </Text>
        <View style={styles.readTime}>
          <Feather color={colors.secondaryText} name="clock" size={14} />
          <Text style={styles.readTimeText}>{article.readTime}</Text>
        </View>
      </View>

      <Button
        icon="external-link"
        onPress={openPublisher}
        title="Read full article"
        variant="secondary"
      />
      {publisherError ? <Text accessibilityRole="alert" style={styles.linkError}>{publisherError}</Text> : null}
      <Button
        icon={isFavourite ? 'heart' : 'heart'}
        onPress={onToggleFavourite}
        title={isFavourite ? 'Saved to favourites' : 'Add to favourites'}
        variant={isFavourite ? 'secondary' : 'primary'}
      />

      <View style={styles.journalCard}>
        <View style={styles.journalHeading}>
          <View style={styles.journalIcon}>
            <Feather color={colors.accent} name="edit-3" size={17} />
          </View>
          <View style={styles.journalHeadingCopy}>
            <Text style={styles.sectionHeading}>Personal journal</Text>
            <Text style={styles.journalSubheading}>
              {isFavourite ? 'Your thoughts, saved with this story' : 'Save this story to add a journal note'}
            </Text>
          </View>
        </View>
        {isFavourite ? (
          <>
            {journalEntry?.note ? (
              <Text numberOfLines={3} style={styles.note}>
                “{journalEntry.note}”
              </Text>
            ) : (
              <Text style={styles.noteEmpty}>No personal note yet.</Text>
            )}
            {journalEntry?.photoUrl ? (
              <Image
                accessibilityLabel="Your saved journal photo"
                resizeMode="cover"
                source={{ uri: journalEntry.photoUrl }}
                style={styles.journalPhoto}
              />
            ) : null}
            <Pressable
              accessibilityRole="button"
              onPress={onOpenJournal}
              style={styles.editJournal}
            >
              <Text style={styles.editJournalText}>
                {journalEntry?.note || journalEntry?.photoUrl ? 'Edit journal entry' : 'Add a personal note'}
              </Text>
              <Feather color={colors.accent} name="arrow-right" size={16} />
            </Pressable>
          </>
        ) : (
          <Text style={styles.noteEmpty}>
            Add it to your favourites first to keep personal notes and photos with it.
          </Text>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md },
  imageWrap: { height: 250, overflow: 'hidden', borderRadius: radius.lg, position: 'relative' },
  image: { width: '100%', height: '100%' },
  imageFallback: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.cardRaised },
  imageBadge: {
    position: 'absolute',
    left: spacing.md,
    bottom: spacing.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: 'rgba(11, 17, 32, 0.84)',
  },
  imageBadgeText: { color: colors.accent, fontFamily: fonts.bold, fontSize: 10, letterSpacing: 0.5 },
  metadata: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  source: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, flex: 1 },
  sourceText: { color: colors.secondaryText, fontFamily: fonts.medium, fontSize: 12 },
  date: { color: colors.mutedText, fontFamily: fonts.regular, fontSize: 11 },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 24, lineHeight: 32 },
  summary: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 15, lineHeight: 23 },
  detailCard: {
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  sectionHeading: { color: colors.text, fontFamily: fonts.semibold, fontSize: 16 },
  body: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 13, lineHeight: 21 },
  readTime: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.xs },
  readTimeText: { color: colors.secondaryText, fontFamily: fonts.medium, fontSize: 12 },
  journalCard: {
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  journalHeading: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  journalIcon: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
  },
  journalHeadingCopy: { flex: 1, gap: spacing.xxs },
  journalSubheading: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 11 },
  note: { color: colors.text, fontFamily: fonts.regular, fontSize: 13, lineHeight: 20 },
  noteEmpty: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 12, lineHeight: 19 },
  linkError: { color: colors.danger, fontFamily: fonts.regular, fontSize: 12, textAlign: 'center' },
  journalPhoto: { width: '100%', height: 140, borderRadius: radius.sm },
  editJournal: {
    minHeight: 48,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  editJournalText: { color: colors.accent, fontFamily: fonts.semibold, fontSize: 13 },
});
