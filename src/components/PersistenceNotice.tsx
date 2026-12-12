import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { fonts, radius, spacing, type ThemeColors } from '../theme';
import { useThemeStyles } from '../theme/useThemeStyles';

type PersistenceNoticeProps = {
  message: string | null;
};

export function PersistenceNotice({ message }: PersistenceNoticeProps) {
  const { colors, styles } = useThemeStyles(createStyles);
  if (!message) return null;

  return (
    <View style={styles.container}>
      <Feather color={colors.danger} name="alert-circle" size={16} />
      <Text accessibilityRole="alert" style={styles.message}>
        {message}
      </Text>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
  container: {
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: 'rgba(251, 113, 133, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(251, 113, 133, 0.3)',
  },
  message: {
    flex: 1,
    color: colors.danger,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  });
}
