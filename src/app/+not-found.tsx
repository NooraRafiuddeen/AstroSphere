import { Redirect, router } from 'expo-router';
import { EmptyState } from '../components/StateViews';
import { Header } from '../components/Header';
import { Screen } from '../components/Screen';
import { routes } from '../navigation/routes';
import { useAstroSphereState } from '../store/astroSphereStore';
import { spacing } from '../theme';

export default function NotFoundRoute() {
  const { auth } = useAstroSphereState();

  if (auth.status !== 'authenticated') {
    return <Redirect href={routes.login} />;
  }

  return (
    <Screen contentStyle={{ paddingTop: spacing.xl }}>
      <Header onBack={() => router.replace(routes.home)} title="Page not found" />
      <EmptyState
        actionLabel="Go to Home"
        icon="alert-circle"
        message="We couldn't find the page you were looking for."
        onAction={() => router.replace(routes.home)}
        title="Page not found"
      />
    </Screen>
  );
}
