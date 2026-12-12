import { ProfileScreen } from '../../features/profile/ProfileScreen';
import { setAppearance } from '../../store/contentSlice';
import { signOut } from '../../store/authSlice';
import { useAppDispatch, useAppSelector } from '../../store/hooks';

export default function ProfileRoute() {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);
  const isLightMode = useAppSelector(
    (state) => state.content.isLightMode,
  );
  const appearanceError = useAppSelector(
    (state) => state.content.appearanceError,
  );

  if (auth.status !== 'authenticated') return null;

  return (
    <ProfileScreen
      firstName={auth.user.firstName}
      imageUrl={auth.user.image}
      lastName={auth.user.lastName}
      isLightMode={isLightMode}
      persistenceError={appearanceError}
      onSignOut={() => {
        void dispatch(signOut());
      }}
      onToggleLightMode={() => {
        void dispatch(setAppearance(isLightMode ? 'dark' : 'light'));
      }}
      username={auth.user.username}
    />
  );
}
