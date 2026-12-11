import { router } from 'expo-router';
import { RegistrationScreen } from '../features/auth/RegistrationScreen';
import { routes } from '../navigation/routes';
import { useAstroSphereState } from '../store/astroSphereStore';

export default function RegisterRoute() {
  const app = useAstroSphereState();

  return (
    <RegistrationScreen
      onBack={() => router.replace(routes.login)}
      onRegister={(name, username) => {
        app.signIn(name, username);
        router.replace(routes.home);
      }}
    />
  );
}
