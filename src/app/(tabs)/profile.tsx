import { router } from 'expo-router';
import { ProfileScreen } from '../../features/profile/ProfileScreen';
import { routes } from '../../navigation/routes';
import { useAstroSphereState } from '../../store/astroSphereStore';

export default function ProfileRoute() {
  const app = useAstroSphereState();

  return (
    <ProfileScreen
      lightModePreview={app.lightModePreview}
      name={app.userName}
      onPreviewState={(state) => {
        app.setHomePreviewState(state);
        router.navigate(routes.home);
      }}
      onSignOut={() => router.replace(routes.login)}
      onToggleLightMode={() =>
        app.setLightModePreview((current) => !current)
      }
      username={app.username}
    />
  );
}
