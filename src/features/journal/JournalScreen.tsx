import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Button } from '../../components/Button';
import { Header } from '../../components/Header';
import { Screen } from '../../components/Screen';
import type { Article, JournalEntry } from '../../types';
import { colors, fonts, radius, spacing } from '../../theme';

const samplePhotos = [
  'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1000&q=85',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=85',
];

type JournalScreenProps = {
  article: Article;
  initialEntry?: JournalEntry;
  onBack: () => void;
  onSave: (entry: JournalEntry) => void;
  onDelete: () => void;
};

export function JournalScreen({
  article,
  initialEntry,
  onBack,
  onSave,
  onDelete,
}: JournalScreenProps) {
  const [note, setNote] = useState(initialEntry?.note ?? '');
  const [photoUrl, setPhotoUrl] = useState<string | null>(
    initialEntry?.photoUrl ?? null,
  );
  const [permissionMessage, setPermissionMessage] = useState('');
  const [samplePhotoIndex, setSamplePhotoIndex] = useState(0);

  function showPhotoPermission(kind: 'camera' | 'gallery') {
    const source = kind === 'camera' ? 'Camera' : 'Gallery';
    setPermissionMessage(
      `${source} access isn't available in this preview. In the complete app, allow ${source.toLowerCase()} access in your device settings to attach a personal photo.`,
    );
  }

  function handleSave() {
    onSave({ note: note.trim(), photoUrl });
    onBack();
  }

  return (
    <Screen contentStyle={styles.content}>
      <Header onBack={onBack} title="Personal journal" />
      <View style={styles.articleCard}>
        <View style={styles.articleIcon}>
          <Feather color={colors.accent} name="bookmark" size={17} />
        </View>
        <View style={styles.articleCopy}>
          <Text style={styles.articleLabel}>SAVED STORY</Text>
          <Text numberOfLines={2} style={styles.articleTitle}>{article.title}</Text>
          <Text style={styles.articleSource}>{article.source}</Text>
        </View>
      </View>

      <View style={styles.sectionHeading}>
        <View style={styles.sectionIcon}>
          <Feather color={colors.accent} name="edit-3" size={18} />
        </View>
        <View style={styles.sectionCopy}>
          <Text style={styles.sectionTitle}>Your thoughts</Text>
          <Text style={styles.sectionSubtitle}>Only you can see your personal journal.</Text>
        </View>
      </View>
      <View style={styles.inputWrap}>
        <TextInput
          accessibilityLabel="Personal note"
          multiline
          maxLength={500}
          onChangeText={setNote}
          placeholder="What caught your attention? Save a thought for later..."
          placeholderTextColor={colors.mutedText}
          textAlignVertical="top"
          value={note}
          style={styles.textInput}
        />
        <Text style={styles.characterCount}>{note.length}/500</Text>
      </View>

      <View style={styles.photoHeading}>
        <Text style={styles.sectionTitle}>A photo to remember it by</Text>
        <Text style={styles.sectionSubtitle}>Add a personal image to this story.</Text>
      </View>
      <View style={styles.photoActions}>
        <View style={styles.action}>
          <Button
            compact
            icon="camera"
            onPress={() => showPhotoPermission('camera')}
            title="Take photo"
            variant="secondary"
          />
        </View>
        <View style={styles.action}>
          <Button
            compact
            icon="image"
            onPress={() => showPhotoPermission('gallery')}
            title="Choose from gallery"
            variant="secondary"
          />
        </View>
      </View>
      {permissionMessage ? (
        <View accessibilityRole="alert" style={styles.permissionBanner}>
          <Feather color={colors.accent} name="info" size={17} />
          <Text style={styles.permissionText}>{permissionMessage}</Text>
        </View>
      ) : null}

      {photoUrl ? (
        <View style={styles.photoCard}>
          <Image
            accessibilityLabel="Attached sample photo"
            resizeMode="cover"
            source={{ uri: photoUrl }}
            style={styles.photo}
          />
          <View style={styles.photoOverlay}>
            <View style={styles.sampleLabel}>
              <Feather color={colors.white} name="image" size={13} />
              <Text style={styles.sampleText}>SAMPLE PHOTO</Text>
            </View>
            <View style={styles.photoButtons}>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setSamplePhotoIndex((index) => (index + 1) % samplePhotos.length);
                  setPhotoUrl(samplePhotos[(samplePhotoIndex + 1) % samplePhotos.length]);
                  setPermissionMessage('Sample attachment replaced. Camera and gallery access are not implemented in this preview.');
                }}
                style={styles.photoButton}
              >
                <Feather color={colors.white} name="refresh-cw" size={14} />
                <Text style={styles.photoButtonText}>Replace</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => {
                  setPhotoUrl(null);
                  setPermissionMessage('');
                }}
                style={styles.photoButton}
              >
                <Feather color={colors.white} name="trash-2" size={14} />
                <Text style={styles.photoButtonText}>Remove</Text>
              </Pressable>
            </View>
          </View>
        </View>
      ) : (
        <View style={styles.noPhoto}>
          <Feather color={colors.secondaryText} name="image" size={22} />
          <Text style={styles.noPhotoText}>No photo attached yet</Text>
          <Text style={styles.noPhotoHint}>Photo attachments are preview-only in this phase.</Text>
        </View>
      )}

      <Button icon="save" onPress={handleSave} title="Save changes" />
      <Pressable
        accessibilityRole="button"
        onPress={onDelete}
        style={styles.deleteButton}
      >
        <Feather color={colors.danger} name="trash-2" size={16} />
        <Text style={styles.deleteText}>Delete journal entry</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.md },
  articleCard: {
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  articleIcon: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
  },
  articleCopy: { flex: 1, gap: spacing.xxs },
  articleLabel: { color: colors.accent, fontFamily: fonts.bold, fontSize: 9, letterSpacing: 0.9 },
  articleTitle: { color: colors.text, fontFamily: fonts.semibold, fontSize: 13, lineHeight: 19 },
  articleSource: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 11 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  sectionIcon: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: 'rgba(124, 58, 237, 0.16)',
  },
  sectionCopy: { gap: spacing.xxs },
  sectionTitle: { color: colors.text, fontFamily: fonts.semibold, fontSize: 15 },
  sectionSubtitle: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 11, lineHeight: 17 },
  inputWrap: {
    minHeight: 168,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  textInput: {
    minHeight: 116,
    color: colors.text,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 21,
  },
  characterCount: { color: colors.mutedText, fontFamily: fonts.regular, fontSize: 10, textAlign: 'right' },
  photoHeading: { gap: spacing.xxs, marginTop: spacing.xs },
  photoActions: { flexDirection: 'row', gap: spacing.sm },
  action: { flex: 1 },
  permissionBanner: {
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.22)',
  },
  permissionText: { flex: 1, color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 12, lineHeight: 18 },
  photoCard: { height: 210, position: 'relative', overflow: 'hidden', borderRadius: radius.md },
  photo: { width: '100%', height: '100%' },
  photoOverlay: {
    ...StyleSheet.absoluteFill,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(2, 6, 23, 0.18)',
  },
  sampleLabel: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(11, 17, 32, 0.82)',
  },
  sampleText: { color: colors.white, fontFamily: fonts.bold, fontSize: 9, letterSpacing: 0.5 },
  photoButtons: { flexDirection: 'row', gap: spacing.xs },
  photoButton: {
    minHeight: 48,
    minWidth: 48,
    paddingHorizontal: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(11, 17, 32, 0.82)',
  },
  photoButtonText: { color: colors.white, fontFamily: fonts.medium, fontSize: 11 },
  noPhoto: {
    minHeight: 140,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    borderRadius: radius.md,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  noPhotoText: { color: colors.text, fontFamily: fonts.medium, fontSize: 13 },
  noPhotoHint: { color: colors.mutedText, fontFamily: fonts.regular, fontSize: 11 },
  deleteButton: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  deleteText: { color: colors.danger, fontFamily: fonts.medium, fontSize: 13 },
});
