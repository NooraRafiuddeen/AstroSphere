import { Feather } from '@expo/vector-icons';
import type { ComponentProps, ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { fonts, spacing, type ThemeColors } from '../theme';
import { useThemeStyles } from '../theme/useThemeStyles';

type IconName = ComponentProps<typeof Feather>['name'];

type HeaderProps = {
  title: string;
  onBack?: () => void;
  rightIcon?: IconName;
  onRightPress?: () => void;
  rightContent?: ReactNode;
};

export function Header({
  title,
  onBack,
  rightIcon,
  onRightPress,
  rightContent,
}: HeaderProps) {
  const { colors, styles } = useThemeStyles(createStyles);

  return (
    <View style={styles.row}>
      {onBack ? (
        <Pressable
          accessibilityLabel="Go back"
          accessibilityRole="button"
          onPress={onBack}
          style={styles.iconButton}
        >
          <Feather color={colors.text} name="arrow-left" size={20} />
        </Pressable>
      ) : (
        <View style={styles.side} />
      )}
      <Text numberOfLines={1} style={styles.title}>
        {title}
      </Text>
      <View style={styles.side}>
        {rightIcon && onRightPress ? (
          <Pressable
            accessibilityRole="button"
            onPress={onRightPress}
            style={styles.iconButton}
          >
            <Feather color={colors.text} name={rightIcon} size={20} />
          </Pressable>
        ) : (
          rightContent
        )}
      </View>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
  row: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  side: {
    width: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButton: {
    width: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: colors.card,
  },
  title: {
    flex: 1,
    color: colors.text,
    fontFamily: fonts.semibold,
    fontSize: 16,
    textAlign: 'center',
  },
  });
}
