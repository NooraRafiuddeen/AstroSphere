import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { fonts, radius, spacing, type ThemeColors } from '../theme';
import { useThemeStyles } from '../theme/useThemeStyles';
import { Button } from './Button';

type ConfirmationDialogProps = {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ConfirmationDialog({
  visible,
  title,
  message,
  confirmLabel = 'Confirm',
  onCancel,
  onConfirm,
}: ConfirmationDialogProps) {
  const { styles } = useThemeStyles(createStyles);

  return (
    <Modal
      animationType="fade"
      onRequestClose={onCancel}
      transparent
      visible={visible}
    >
      <View style={styles.scrim}>
        <Pressable
          accessibilityLabel="Close confirmation"
          onPress={onCancel}
          style={StyleSheet.absoluteFill}
        />
        <View accessibilityRole="alert" style={styles.dialog}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <View style={styles.action}>
              <Button onPress={onCancel} title="Cancel" variant="secondary" />
            </View>
            <View style={styles.action}>
              <Button onPress={onConfirm} title={confirmLabel} variant="danger" />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
  scrim: {
    flex: 1,
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.overlay,
  },
  dialog: {
    width: '100%',
    maxWidth: 380,
    padding: spacing.xl,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    gap: spacing.md,
  },
  title: { color: colors.text, fontFamily: fonts.semibold, fontSize: 19 },
  message: {
    color: colors.secondaryText,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 21,
  },
  actions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xs },
  action: { flex: 1 },
  });
}
