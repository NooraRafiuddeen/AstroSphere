import { Redirect } from 'expo-router';
import { routes } from '../navigation/routes';
import { useAstroSphereState } from '../store/astroSphereStore';

export default function IndexRoute() {
  const { isAuthenticated } = useAstroSphereState();
  return <Redirect href={isAuthenticated ? routes.home : routes.login} />;
}
