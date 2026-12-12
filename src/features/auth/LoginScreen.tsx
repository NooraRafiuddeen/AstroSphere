import { Feather } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Screen } from '../../components/Screen';
import { getAuthErrorMessage } from '../../services/authApi';
import { fonts, radius, spacing, type ThemeColors } from '../../theme';
import { useThemeStyles } from '../../theme/useThemeStyles';
import type { AuthFeedback } from '../../types/auth';
import { validateLogin } from '../../utils/validation';

type LoginScreenProps = {
  onCreateAccount: () => void;
  onLogin: (username: string, password: string) => Promise<void>;
  onClearFeedback: () => void;
  feedback: AuthFeedback | null;
};

export function LoginScreen({
  onCreateAccount,
  onLogin,
  onClearFeedback,
  feedback,
}: LoginScreenProps) {
  const { colors, styles } = useThemeStyles(createStyles);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [requestError, setRequestError] = useState('');
  const [loading, setLoading] = useState(false);
  const submissionInProgress = useRef(false);

  async function handleSignIn() {
    if (submissionInProgress.current) return;

    const validation = validateLogin(username, password);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    submissionInProgress.current = true;
    setLoading(true);
    setRequestError('');
    onClearFeedback();
    try {
      await onLogin(username.trim(), password);
    } catch (error) {
      setRequestError(getAuthErrorMessage(error));
    } finally {
      submissionInProgress.current = false;
      setLoading(false);
    }
  }

  const displayedFeedback = requestError
    ? { kind: 'error' as const, message: requestError }
    : feedback;

  return (
    <Screen contentStyle={styles.content}>
      <View style={styles.logoWrap}>
        <View style={styles.logo}>
          <Feather color={colors.accent} name="globe" size={34} />
          <View style={styles.orbit} />
        </View>
        <Text style={styles.brand}>AstroSphere</Text>
        <Text style={styles.tagline}>Your universe, a little closer.</Text>
      </View>

      <View style={styles.heading}>
        <Text style={styles.title}>Welcome back</Text>
        <Text style={styles.subtitle}>
          Sign in to pick up where your curiosity left off.
        </Text>
      </View>

      <View style={styles.form}>
        <Input
          autoCapitalize="none"
          error={errors.username}
          label="Username"
          leftIcon="user"
          onChangeText={(value) => {
            setUsername(value);
            setErrors((current) => ({ ...current, username: '' }));
            setRequestError('');
            onClearFeedback();
          }}
          placeholder="Enter your DummyJSON username"
          textContentType="username"
          value={username}
        />
        <Input
          error={errors.password}
          label="Password"
          leftIcon="lock"
          onChangeText={(value) => {
            setPassword(value);
            setErrors((current) => ({ ...current, password: '' }));
            setRequestError('');
            onClearFeedback();
          }}
          placeholder="Enter your password"
          secureTextEntry
          textContentType="password"
          value={password}
        />
        <Button
          icon="arrow-right"
          loading={loading}
          onPress={handleSignIn}
          title="Sign in"
        />
      </View>
      {displayedFeedback ? (
        <View
          accessibilityRole="alert"
          style={[
            styles.feedback,
            displayedFeedback.kind === 'error'
              ? styles.feedbackError
              : styles.feedbackSuccess,
          ]}
        >
          <Feather
            color={
              displayedFeedback.kind === 'error'
                ? colors.danger
                : colors.success
            }
            name={displayedFeedback.kind === 'error' ? 'alert-circle' : 'check-circle'}
            size={17}
          />
          <Text style={styles.feedbackText}>{displayedFeedback.message}</Text>
        </View>
      ) : null}

      <View style={styles.footer}>
        <Text style={styles.footerText}>New to AstroSphere?</Text>
        <Pressable
          accessibilityRole="button"
          onPress={onCreateAccount}
          style={styles.linkButton}
        >
          <Text style={styles.link}>Create account</Text>
        </Pressable>
      </View>

      <View style={styles.demoNotice}>
        <Feather color={colors.accent} name="info" size={15} />
        <Text style={styles.demoText}>
          Demo account: emilys / emilyspass. New registrations do not create sign-in accounts.
        </Text>
      </View>
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
  content: { flexGrow: 1, justifyContent: 'center', paddingVertical: spacing.xxl },
  logoWrap: { alignItems: 'center', gap: spacing.xs, marginBottom: spacing.xl },
  logo: {
    width: 78,
    height: 78,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: 'rgba(124, 58, 237, 0.18)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.32)',
    marginBottom: spacing.xs,
  },
  orbit: {
    position: 'absolute',
    width: 98,
    height: 34,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.7)',
    transform: [{ rotate: '-27deg' }],
  },
  brand: { color: colors.text, fontFamily: fonts.bold, fontSize: 24 },
  tagline: { color: colors.secondaryText, fontFamily: fonts.regular, fontSize: 13 },
  heading: { gap: spacing.xs, marginBottom: spacing.xs },
  title: { color: colors.text, fontFamily: fonts.bold, fontSize: 27 },
  subtitle: {
    color: colors.secondaryText,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 21,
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
  demoNotice: {
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: 'rgba(56, 189, 248, 0.08)',
  },
  demoText: {
    flex: 1,
    color: colors.secondaryText,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  feedback: {
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    borderRadius: radius.sm,
  },
  feedbackError: {
    backgroundColor: 'rgba(251, 113, 133, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(251, 113, 133, 0.24)',
  },
  feedbackSuccess: {
    backgroundColor: 'rgba(56, 189, 248, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.22)',
  },
  feedbackText: {
    flex: 1,
    color: colors.secondaryText,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 18,
  },
  });
}
