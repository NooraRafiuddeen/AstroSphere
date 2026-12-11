import { router } from 'expo-router';
import { LoginScreen } from '../features/auth/LoginScreen';
import { routes } from '../navigation/routes';
import { useAstroSphereState } from '../store/astroSphereStore';

export default function LoginRoute() {
  const app = useAstroSphereState();

  return (
    <LoginScreen
      feedback={
        app.auth.status === 'unauthenticated' ? app.auth.feedback : null
      }
      onClearFeedback={app.clearAuthFeedback}
      onCreateAccount={() => {
        app.clearAuthFeedback();
        router.push(routes.register);
      }}
      onLogin={app.login}
    />
  );
}
