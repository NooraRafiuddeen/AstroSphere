import { router } from 'expo-router';
import { LoginScreen } from '../features/auth/LoginScreen';
import { routes } from '../navigation/routes';
import { useAstroSphereState } from '../store/astroSphereStore';

export default function LoginRoute() {
  const app = useAstroSphereState();

  return (
    <LoginScreen
      onCreateAccount={() => router.push(routes.register)}
      onLogin={(name, username) => {
        app.signIn(name, username);
        router.replace(routes.home);
      }}
    />
  );
}
