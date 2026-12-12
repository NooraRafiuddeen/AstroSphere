import { Feather } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/Button';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Screen } from '../../components/Screen';
import { getAuthErrorMessage } from '../../services/authApi';
import { fonts, radius, spacing, type ThemeColors } from '../../theme';
import { useThemeStyles } from '../../theme/useThemeStyles';
import { validateRegistration } from '../../utils/validation';

type RegistrationScreenProps = {
  onBack: () => void;
  onRegister: (
    fullName: string,
    username: string,
    password: string,
  ) => Promise<void>;
};

export function RegistrationScreen({ onBack, onRegister }: RegistrationScreenProps) {
  const { colors, styles } = useThemeStyles(createStyles);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [requestError, setRequestError] = useState('');
  const [loading, setLoading] = useState(false);
  const submissionInProgress = useRef(false);

  async function handleRegister() {
    if (submissionInProgress.current) return;

    const validation = validateRegistration(name, username, password, confirmPassword);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    submissionInProgress.current = true;
    setLoading(true);
    setRequestError('');
    try {
      await onRegister(name.trim(), username.trim(), password);
    } catch (error) {
      setRequestError(getAuthErrorMessage(error));
    } finally {
      submissionInProgress.current = false;
      setLoading(false);
    }
  }

  return (
    <Screen contentStyle={styles.content}>
      <Header onBack={onBack} title="Create account" />
      <View style={styles.intro}>
        <View style={styles.iconCircle}>
          <Feather color={colors.accent} name="user-plus" size={24} />
        </View>
        <Text style={styles.title}>Join the discovery</Text>
        <Text style={styles.subtitle}>
          Make a little space for the things that amaze you.
        </Text>
      </View>
      <View style={styles.form}>
        <Input
          autoCapitalize="words"
          error={errors.name}
          label="Full name"
          leftIcon="user"
          onChangeText={(value) => {
            setName(value);
            setErrors((current) => ({ ...current, name: '' }));
          }}
          placeholder="Maya Chen"
          textContentType="name"
          value={name}
        />
        <Input
          autoCapitalize="none"
          error={errors.username}
          label="Username"
          leftIcon="at-sign"
          onChangeText={(value) => {
            setUsername(value);
            setErrors((current) => ({ ...current, username: '' }));
          }}
          placeholder="Choose a username"
          textContentType="username"
          value={username}
        />
        <Input
          error={errors.password}
          label="Password"
          leftIcon="lock"
          onChangeText={(value) => {
            setPassword(value);
            setErrors((current) => ({
              ...current,
              password: '',
              confirmPassword: '',
            }));
          }}
          placeholder="At least 6 characters"
          secureTextEntry
          textContentType="newPassword"
          value={password}
        />
        <Input
          error={errors.confirmPassword}
          label="Confirm password"
          leftIcon="shield"
          onChangeText={(value) => {
            setConfirmPassword(value);
            setErrors((current) => ({ ...current, confirmPassword: '' }));
          }}
          placeholder="Enter your password again"
          secureTextEntry
          textContentType="newPassword"
          value={confirmPassword}
        />
        <Button
          icon="star"
          loading={loading}
          onPress={handleRegister}
          title="Create account"
        />
      </View>
      {requestError ? (
        <View accessibilityRole="alert" style={styles.requestError}>
          <Feather color={colors.danger} name="alert-circle" size={17} />
          <Text style={styles.requestErrorText}>{requestError}</Text>
        </View>
      ) : null}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account?</Text>
        <Pressable
          accessibilityRole="button"
          onPress={onBack}
          style={styles.linkButton}
        >
          <Text style={styles.link}>Sign in</Text>
        </Pressable>
      </View>
      <Text style={styles.disclaimer}>
        DummyJSON simulates registration; new accounts are not saved and cannot sign in.
      </Text>
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
  content: { flexGrow: 1, justifyContent: 'center', paddingVertical: spacing.xl },
  intro: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.sm },
  iconCircle: {
    width: 58,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: 'rgba(124, 58, 237, 0.18)',
  },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 25 },
  subtitle: {
    maxWidth: 300,
    color: colors.secondaryText,
    fontFamily: fonts.regular,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
  form: { gap: spacing.md },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  footerText: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 13 },
  linkButton: { minHeight: 48, justifyContent: 'center', paddingHorizontal: spacing.xs },
  link: { color: colors.accent, fontFamily: fonts.semibold, fontSize: 13 },
  disclaimer: {
    color: colors.mutedText,
    fontFamily: fonts.regular,
    fontSize: 11,
    textAlign: 'center',
  },
  requestError: {
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: 'rgba(251, 113, 133, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(251, 113, 133, 0.24)',
  },
  requestErrorText: {
    flex: 1,
    color: colors.danger,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  });
}
