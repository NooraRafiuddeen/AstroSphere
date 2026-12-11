import { Redirect } from 'expo-router';
import { routes } from '../navigation/routes';
import { useAstroSphereState } from '../store/astroSphereStore';

export default function IndexRoute() {
  const { auth } = useAstroSphereState();
  return (
    <Redirect
      href={auth.status === 'authenticated' ? routes.home : routes.login}
    />
  );
}
