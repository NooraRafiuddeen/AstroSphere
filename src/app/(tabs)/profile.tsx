import { ProfileScreen } from '../../features/profile/ProfileScreen';
import { setLightModePreview } from '../../store/contentSlice';
import { signOut } from '../../store/authSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';

export default function ProfileRoute() {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);
  const lightModePreview = useAppSelector(
    (state) => state.content.lightModePreview,
  );

  if (auth.status !== 'authenticated') return null;

  return (
    <ProfileScreen
      firstName={auth.user.firstName}
      imageUrl={auth.user.image}
      lastName={auth.user.lastName}
      lightModePreview={lightModePreview}
      onSignOut={() => {
        void dispatch(signOut());
      }}
      onToggleLightMode={() =>
        dispatch(setLightModePreview(!lightModePreview))
      }
      username={auth.user.username}
    />
  );
}
