import { Redirect } from 'expo-router';
import { routes } from '../navigation/routes';
import { useAppSelector } from '../store/hooks';

export default function IndexRoute() {
  const auth = useAppSelector((state) => state.auth);
  return (
    <Redirect
      href={auth.status === 'authenticated' ? routes.home : routes.login}
    />
  );
}
