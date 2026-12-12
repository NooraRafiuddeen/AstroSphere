import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Image,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { Button } from '../../components/Button';
import { Screen } from '../../components/Screen';
import { fonts, radius, spacing, type ThemeColors } from '../../theme';
import { useThemeStyles } from '../../theme/useThemeStyles';

type ProfileScreenProps = {
  firstName: string;
  lastName: string;
  username: string;
  imageUrl?: string;
  isLightMode: boolean;
  persistenceError: string | null;
  onToggleLightMode: () => void;
  onSignOut: () => void;
};

export function ProfileScreen({
  firstName,
  lastName,
  username,
  imageUrl,
  isLightMode,
  persistenceError,
  onToggleLightMode,
  onSignOut,
}: ProfileScreenProps) {
  const { colors, styles } = useThemeStyles(createStyles);
  const [avatarLoadFailed, setAvatarLoadFailed] = useState(false);
  const name = [firstName, lastName].filter(Boolean).join(' ');
  const initials = `${firstName.slice(0, 1)}${lastName.slice(0, 1)}`.toUpperCase();

  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.top}>
        <Text style={styles.pageTitle}>Your profile</Text>
        <Text style={styles.subtitle}>A little corner of your universe.</Text>
      </View>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          {imageUrl && !avatarLoadFailed ? (
            <Image
              accessibilityLabel={`${name}'s profile photo`}
              onError={() => setAvatarLoadFailed(true)}
              source={{ uri: imageUrl }}
              style={styles.avatarImage}
            />
          ) : (
            <Text style={styles.avatarText}>{initials}</Text>
          )}
          <View style={styles.avatarOrbit} />
        </View>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.username}>@{username}</Text>
        <View style={styles.memberBadge}>
          <Feather color={colors.accent} name="star" size={12} />
          <Text style={styles.memberText}>COSMIC EXPLORER</Text>
        </View>
      </View>

      <View style={styles.sectionLabel}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <Text style={styles.sectionHint}>MAKE IT YOURS</Text>
      </View>
      <View style={styles.settingCard}>
        <View style={styles.settingIcon}>
          <Feather color={colors.accent} name={isLightMode ? 'sun' : 'moon'} size={18} />
        </View>
        <View style={styles.settingCopy}>
          <Text style={styles.settingTitle}>Light appearance</Text>
          <Text style={styles.settingHint}>Use a lighter look across AstroSphere.</Text>
        </View>
        <Switch
          accessibilityLabel="Toggle light appearance"
          onValueChange={onToggleLightMode}
          hitSlop={12}
          trackColor={{ false: colors.border, true: colors.primary }}
          value={isLightMode}
          thumbColor={colors.text}
        />
      </View>

      <View style={styles.phaseNote}>
        <Feather color={colors.secondaryText} name="info" size={15} />
        <Text style={styles.phaseText}>
          Your profile is loaded from DummyJSON. Mobile sign-in is stored securely; web sessions reset on refresh. Appearance and journal changes are saved on this device.
        </Text>
      </View>
      {persistenceError ? (
        <Text accessibilityRole="alert" style={styles.persistenceError}>
          {persistenceError}
        </Text>
      ) : null}
      <Button icon="log-out" onPress={onSignOut} title="Log out" variant="danger" />
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
  content: { paddingTop: spacing.xl },
  top: { gap: spacing.xs },
  pageTitle: { color: colors.text, fontFamily: fonts.bold, fontSize: 25 },
  subtitle: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 13 },
  profileCard: {
    minHeight: 220,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.xl,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  avatar: {
    width: 78,
    height: 78,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: 'rgba(124, 58, 237, 0.22)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.38)',
    position: 'relative',
  },
  avatarText: { color: colors.text, fontFamily: fonts.bold, fontSize: 23 },
  avatarImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: radius.pill,
  },
  avatarOrbit: {
    position: 'absolute',
    width: 98,
    height: 36,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.45)',
    transform: [{ rotate: '-22deg' }],
  },
  name: { color: colors.text, fontFamily: fonts.semibold, fontSize: 20 },
  username: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 13 },
  memberBadge: {
    minHeight: 30,
    paddingHorizontal: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
  },
  memberText: { color: colors.accent, fontFamily: fonts.bold, fontSize: 9, letterSpacing: 0.65 },
  sectionLabel: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { color: colors.text, fontFamily: fonts.semibold, fontSize: 16 },
  sectionHint: { color: colors.mutedText, fontFamily: fonts.bold, fontSize: 9, letterSpacing: 0.8 },
  settingCard: {
    minHeight: 76,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  settingIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 13,
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
  },
  settingCopy: { flex: 1, gap: spacing.xxs },
  settingTitle: { color: colors.text, fontFamily: fonts.medium, fontSize: 13 },
  settingHint: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 10, lineHeight: 15 },
  phaseNote: {
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
  },
  phaseText: { flex: 1, color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 11, lineHeight: 17 },
  persistenceError: { color: colors.danger, fontFamily: fonts.regular, fontSize: 12, lineHeight: 18 },
  });
}
