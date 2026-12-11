import { router } from 'expo-router';
import { RegistrationScreen } from '../features/auth/RegistrationScreen';
import { routes } from '../navigation/routes';
import { registerAccount } from '../store/authSlice';
import { useAppDispatch } from '../store/hooks';

export default function RegisterRoute() {
  const dispatch = useAppDispatch();

  return (
    <RegistrationScreen
      onBack={() => router.replace(routes.login)}
      onRegister={async (fullName, username, password) => {
        await dispatch(
          registerAccount({ fullName, username, password }),
        ).unwrap();
        router.replace(routes.login);
      }}
    />
  );
}
