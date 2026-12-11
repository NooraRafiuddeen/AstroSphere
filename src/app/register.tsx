import { router } from 'expo-router';
import { RegistrationScreen } from '../features/auth/RegistrationScreen';
import { routes } from '../navigation/routes';

export default function RegisterRoute() {
  return (
    <RegistrationScreen
      onBack={() => router.replace(routes.login)}
      onRegister={() => router.replace(routes.login)}
    />
  );
}
