import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from '../../components/Button';
import { Header } from '../../components/Header';
import { Input } from '../../components/Input';
import { Screen } from '../../components/Screen';
import { simulateRegistration } from '../../services/mockAuth';
import { colors, fonts, radius, spacing } from '../../theme';
import { validateRegistration } from '../../utils/validation';

type RegistrationScreenProps = {
  onBack: () => void;
  onRegister: (name: string, username: string) => void;
};

export function RegistrationScreen({ onBack, onRegister }: RegistrationScreenProps) {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    const validation = validateRegistration(name, username, password, confirmPassword);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setLoading(true);
    const user = await simulateRegistration(name.trim(), username.trim());
    setLoading(false);
    onRegister(user.name, user.username);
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
        This is a Phase 3 preview. Account details are not saved.
      </Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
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
});
