import { router } from 'expo-router';
import { LoginScreen } from '../features/auth/LoginScreen';
import { routes } from '../navigation/routes';
import { clearAuthFeedback, signIn } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';

export default function LoginRoute() {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);

  return (
    <LoginScreen
      feedback={
        auth.status === 'unauthenticated' ? auth.feedback : null
      }
      onClearFeedback={() => dispatch(clearAuthFeedback())}
      onCreateAccount={() => {
        dispatch(clearAuthFeedback());
        router.push(routes.register);
      }}
      onLogin={async (username, password) => {
        await dispatch(signIn({ username, password })).unwrap();
      }}
    />
  );
}
