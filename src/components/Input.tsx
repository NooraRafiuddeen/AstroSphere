import { Feather } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import { fonts, radius, spacing, type ThemeColors } from '../theme';
import { useThemeStyles } from '../theme/useThemeStyles';

type IconName = ComponentProps<typeof Feather>['name'];

type InputProps = TextInputProps & {
  label: string;
  error?: string;
  leftIcon?: IconName;
};

export function Input({ label, error, leftIcon, secureTextEntry, ...props }: InputProps) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const isPassword = Boolean(secureTextEntry);
  const { colors, styles } = useThemeStyles(createStyles);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.field, error && styles.fieldError]}>
        {leftIcon ? (
          <Feather color={colors.secondaryText} name={leftIcon} size={18} />
        ) : null}
        <TextInput
          {...props}
          accessibilityLabel={label}
          autoCorrect={false}
          placeholderTextColor={colors.mutedText}
          secureTextEntry={isPassword && !passwordVisible}
          style={styles.input}
        />
        {isPassword ? (
          <Pressable
            accessibilityLabel={passwordVisible ? 'Hide password' : 'Show password'}
            accessibilityRole="button"
            hitSlop={8}
            onPress={() => setPasswordVisible((visible) => !visible)}
            style={styles.visibility}
          >
            <Feather
              color={colors.secondaryText}
              name={passwordVisible ? 'eye-off' : 'eye'}
              size={18}
            />
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
  wrapper: { gap: spacing.xs },
  label: {
    color: colors.secondaryText,
    fontFamily: fonts.medium,
    fontSize: 13,
  },
  field: {
    minHeight: 54,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  fieldError: { borderColor: colors.danger },
  input: {
    flex: 1,
    minWidth: 0,
    paddingVertical: spacing.sm,
    color: colors.text,
    fontFamily: fonts.regular,
    fontSize: 15,
  },
  visibility: {
    width: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  error: {
    color: colors.danger,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
  },
  });
}
