import { Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import {
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Button } from '../../components/Button';
import { Header } from '../../components/Header';
import { JournalPhoto } from '../../components/JournalPhoto';
import { PersistenceNotice } from '../../components/PersistenceNotice';
import { Screen } from '../../components/Screen';
import type { Article, JournalEntry } from '../../types';
import { fonts, radius, spacing, type ThemeColors } from '../../theme';
import { useThemeStyles } from '../../theme/useThemeStyles';

type JournalScreenProps = {
  article: Article;
  initialEntry?: JournalEntry;
  persistenceError: string | null;
  onBack: () => void;
  onSave: (entry: JournalEntry) => Promise<void>;
  onDelete: () => void;
};

export function JournalScreen({
  article,
  initialEntry,
  persistenceError,
  onBack,
  onSave,
  onDelete,
}: JournalScreenProps) {
  const { colors, styles } = useThemeStyles(createStyles);
  const [note, setNote] = useState(initialEntry?.note ?? '');
  const [photoUrl, setPhotoUrl] = useState<string | null>(
    initialEntry?.photoUrl ?? null,
  );
  const [permissionMessage, setPermissionMessage] = useState('');
  const [showSettingsButton, setShowSettingsButton] = useState(false);
  const [isSelectingPhoto, setIsSelectingPhoto] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [actionError, setActionError] = useState('');

  async function selectPhoto(kind: 'camera' | 'gallery') {
    if (isSelectingPhoto) return;
    setPermissionMessage('');
    setActionError('');
    setShowSettingsButton(false);
    if (Platform.OS !== 'web') setIsSelectingPhoto(true);

    try {
      let result: ImagePicker.ImagePickerResult;
      if (Platform.OS === 'web') {
        result =
          kind === 'camera'
            ? await ImagePicker.launchCameraAsync({ mediaTypes: ['images'] })
            : await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
              });
      } else {
        const permission =
          kind === 'camera'
            ? await ImagePicker.requestCameraPermissionsAsync()
            : await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
          const source = kind === 'camera' ? 'camera' : 'photo library';
          setPermissionMessage(
            permission.canAskAgain
              ? `Allow AstroSphere to access your ${source} to attach a journal photo.`
              : `AstroSphere does not have access to your ${source}. Enable access in your device settings to attach a photo.`,
          );
          setShowSettingsButton(!permission.canAskAgain);
          return;
        }

        result =
          kind === 'camera'
            ? await ImagePicker.launchCameraAsync({
                mediaTypes: ['images'],
                quality: 0.85,
              })
            : await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                quality: 0.85,
              });
      }

      if (!result.canceled && result.assets[0]) {
        setPhotoUrl(result.assets[0].uri);
      }
    } catch {
      setPermissionMessage(
        Platform.OS === 'web'
          ? kind === 'camera'
            ? 'The browser could not access the camera. Check the browser site permissions or use Choose from gallery; camera support varies by browser.'
            : 'The browser could not open the photo picker. Check your browser site permissions and try again.'
          : 'The photo picker could not be opened. Check your device permissions and try again.',
      );
    } finally {
      if (Platform.OS !== 'web') setIsSelectingPhoto(false);
    }
  }

  async function openSettings() {
    try {
      await Linking.openSettings();
    } catch {
      setPermissionMessage(
        'Open AstroSphere in your device settings and enable camera or photo-library access.',
      );
    }
  }

  async function handleSave() {
    setIsSaving(true);
    setActionError('');
    try {
      await onSave({ note: note.trim(), photoUrl });
      onBack();
    } catch (error) {
      setActionError(
        typeof error === 'string'
          ? error
          : error instanceof Error
            ? error.message
            : 'Your journal could not be saved. Please try again.',
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Screen contentStyle={styles.content}>
      <Header onBack={onBack} title="Personal journal" />
      <PersistenceNotice message={persistenceError} />
      <View style={styles.articleCard}>
        <View style={styles.articleIcon}>
          <Feather color={colors.accent} name="bookmark" size={17} />
        </View>
        <View style={styles.articleCopy}>
          <Text style={styles.articleLabel}>SAVED STORY</Text>
          <Text numberOfLines={2} style={styles.articleTitle}>{article.title}</Text>
          <Text style={styles.articleSource}>{article.newsSite}</Text>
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
            disabled={isSelectingPhoto}
            icon="camera"
            loading={isSelectingPhoto}
            onPress={() => {
              void selectPhoto('camera');
            }}
            title="Take photo"
            variant="secondary"
          />
        </View>
        <View style={styles.action}>
          <Button
            compact
            disabled={isSelectingPhoto}
            icon="image"
            loading={isSelectingPhoto}
            onPress={() => {
              void selectPhoto('gallery');
            }}
            title="Choose from gallery"
            variant="secondary"
          />
        </View>
      </View>
      {permissionMessage ? (
        <View accessibilityRole="alert" style={styles.permissionBanner}>
          <Feather color={colors.accent} name="info" size={17} />
          <Text style={styles.permissionText}>{permissionMessage}</Text>
          {showSettingsButton ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                void openSettings();
              }}
              style={styles.settingsButton}
            >
              <Text style={styles.settingsButtonText}>Open settings</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}

      {photoUrl ? (
        <View style={styles.photoCard}>
          <JournalPhoto
            accessibilityLabel="Attached journal photo"
            photoUrl={photoUrl}
            resizeMode="cover"
            style={styles.photo}
          />
          <View style={styles.photoOverlay}>
            <View style={styles.sampleLabel}>
              <Feather color={colors.white} name="image" size={13} />
              <Text style={styles.sampleText}>ATTACHED PHOTO</Text>
            </View>
            <View style={styles.photoButtons}>
              <Pressable
                accessibilityLabel="Replace photo"
                accessibilityRole="button"
                disabled={isSelectingPhoto}
                onPress={() => {
                  void selectPhoto('gallery');
                }}
                style={styles.photoButton}
              >
                <Feather color={colors.white} name="refresh-cw" size={14} />
                <Text style={styles.photoButtonText}>Replace</Text>
              </Pressable>
              <Pressable
                accessibilityLabel="Remove photo"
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
          <Text style={styles.noPhotoHint}>
            Photos are saved with this journal entry on this device.
          </Text>
        </View>
      )}

      <PersistenceNotice message={actionError} />
      <Button
        icon="save"
        loading={isSaving}
        onPress={() => {
          void handleSave();
        }}
        title="Save changes"
      />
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

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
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
  settingsButton: { minHeight: 44, justifyContent: 'center' },
  settingsButtonText: { color: colors.accent, fontFamily: fonts.semibold, fontSize: 12 },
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
}
