import {
  Platform,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';
import type { ReactNode } from 'react';
import { colors, spacing } from '../theme';

type ScreenProps = {
  children: ReactNode;
  contentStyle?: ViewStyle;
  scrollable?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
};

export function Screen({
  children,
  contentStyle,
  scrollable = true,
  refreshing = false,
  onRefresh,
}: ScreenProps) {
  if (!scrollable) {
    return <View style={[styles.scroll, styles.content, contentStyle]}>{children}</View>;
  }

  return (
    <ScrollView
      contentContainerStyle={[styles.content, contentStyle]}
      keyboardShouldPersistTaps="handled"
      refreshControl={
        onRefresh && Platform.OS !== 'web' ? (
          <RefreshControl
            colors={[colors.accent]}
            onRefresh={onRefresh}
            progressBackgroundColor={colors.card}
            refreshing={refreshing}
            tintColor={colors.accent}
          />
        ) : undefined
      }
      showsVerticalScrollIndicator={false}
      style={styles.scroll}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.background },
  content: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
    backgroundColor: colors.background,
  },
});
