import { router } from 'expo-router';
import { RegistrationScreen } from '../features/auth/RegistrationScreen';
import { routes } from '../navigation/routes';
import { useAstroSphereState } from '../store/astroSphereStore';

export default function RegisterRoute() {
  const app = useAstroSphereState();

  return (
    <RegistrationScreen
      onBack={() => router.replace(routes.login)}
      onRegister={async (fullName, username, password) => {
        await app.register(fullName, username, password);
        router.replace(routes.login);
      }}
    />
  );
}
