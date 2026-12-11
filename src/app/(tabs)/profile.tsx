import { router } from 'expo-router';
import { ProfileScreen } from '../../features/profile/ProfileScreen';
import { routes } from '../../navigation/routes';
import { useAstroSphereState } from '../../store/astroSphereStore';

export default function ProfileRoute() {
  const app = useAstroSphereState();

  if (app.auth.status !== 'authenticated') return null;

  return (
    <ProfileScreen
      firstName={app.auth.user.firstName}
      imageUrl={app.auth.user.image}
      lastName={app.auth.user.lastName}
      lightModePreview={app.lightModePreview}
      onPreviewState={(state) => {
        app.setHomePreviewState(state);
        router.navigate(routes.home);
      }}
      onSignOut={app.signOut}
      onToggleLightMode={() =>
        app.setLightModePreview((current) => !current)
      }
      username={app.auth.user.username}
    />
  );
}
