import { Feather } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Button } from './Button';
import { fonts, radius, spacing, type ThemeColors } from '../theme';
import { useThemeStyles } from '../theme/useThemeStyles';

type StateViewProps = {
  title: string;
  message: string;
  icon?: ComponentProps<typeof Feather>['name'];
  actionLabel?: string;
  onAction?: () => void;
};

export function LoadingState({ title = 'Finding something wonderful', message = 'Gathering the latest stories from the cosmos.' }: { title?: string; message?: string }) {
  const { colors, styles } = useThemeStyles(createStyles);

  return (
    <View accessibilityRole="progressbar" style={styles.container}>
      <View style={styles.iconCircle}>
        <ActivityIndicator color={colors.accent} size="large" />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

export function ErrorState({ title, message, icon = 'wifi-off', actionLabel = 'Try again', onAction }: StateViewProps) {
  const { colors, styles } = useThemeStyles(createStyles);

  return (
    <View style={styles.container}>
      <View style={[styles.iconCircle, styles.errorCircle]}>
        <Feather color={colors.danger} name={icon} size={24} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {onAction ? <Button compact icon="refresh-cw" onPress={onAction} title={actionLabel} /> : null}
    </View>
  );
}

export function EmptyState({ title, message, icon = 'moon', actionLabel, onAction }: StateViewProps) {
  const { colors, styles } = useThemeStyles(createStyles);

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Feather color={colors.accent} name={icon} size={25} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction ? (
        <Button compact icon="compass" onPress={onAction} title={actionLabel} />
      ) : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
  container: {
    minHeight: 260,
    padding: spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconCircle: {
    width: 62,
    height: 62,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 31,
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
  },
  errorCircle: { backgroundColor: 'rgba(251, 113, 133, 0.12)' },
  title: {
    color: colors.text,
    fontFamily: fonts.semibold,
    fontSize: 17,
    textAlign: 'center',
  },
  message: {
    maxWidth: 270,
    color: colors.secondaryText,
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
  });
}
