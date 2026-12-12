import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Provider } from 'react-redux';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { hydrateFavourites, hydrateJournalEntries } from '../store/contentSlice';
import { restoreAuth } from '../store/authSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { store } from '../store';
import { colors, fonts } from '../theme';

function AppNavigator() {
  const auth = useAppSelector((state) => state.auth);
  const content = useAppSelector((state) => state.content);
  const favouritesReady =
    auth.status === 'authenticated' &&
    content.favouriteUserId === auth.user.id &&
    (content.favouriteLoadStatus === 'ready' ||
      content.favouriteLoadStatus === 'error');
  const journalReady =
    auth.status === 'authenticated' &&
    content.journalUserId === auth.user.id &&
    (content.journalLoadStatus === 'ready' ||
    content.journalLoadStatus === 'error');

  if (
    auth.status === 'restoring' ||
    (auth.status === 'authenticated' &&
    (!favouritesReady || !journalReady))
  ) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.accent} size="large" />
      </View>
    );
  }

  const isAuthenticated = auth.status === 'authenticated';

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="article/[articleId]" />
        <Stack.Screen name="journal/[articleId]" />
      </Stack.Protected>
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack.Protected>
    </Stack>
  );
}

function AuthBootstrap() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    void dispatch(restoreAuth());
  }, [dispatch]);

  return null;
}

function FavouritesBootstrap() {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);
  const favouriteUserId = useAppSelector(
    (state) => state.content.favouriteUserId,
  );
  const favouriteLoadStatus = useAppSelector(
    (state) => state.content.favouriteLoadStatus,
  );

  useEffect(() => {
    if (auth.status !== 'authenticated') return;
    if (
      favouriteUserId === auth.user.id &&
      favouriteLoadStatus !== 'idle'
    ) {
      return;
    }

    void dispatch(hydrateFavourites(auth.user.id));
  }, [auth, dispatch, favouriteLoadStatus, favouriteUserId]);

  return null;
}

function JournalBootstrap() {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);
  const journalUserId = useAppSelector(
    (state) => state.content.journalUserId,
  );
  const journalLoadStatus = useAppSelector(
    (state) => state.content.journalLoadStatus,
  );

  useEffect(() => {
    if (auth.status !== 'authenticated') return;
    if (
      journalUserId === auth.user.id &&
      journalLoadStatus !== 'idle'
    ) {
      return;
    }

    void dispatch(hydrateJournalEntries(auth.user.id));
  }, [auth, dispatch, journalLoadStatus, journalUserId]);

  return null;
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  if (fontError) {
    return (
      <View style={styles.fontError}>
        <Text style={styles.fontErrorTitle}>
          AstroSphere could not load its typeface.
        </Text>
        <Text style={styles.fontErrorText}>{fontError.message}</Text>
      </View>
    );
  }

  if (!fontsLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.accent} size="large" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <AuthBootstrap />
        <FavouritesBootstrap />
        <JournalBootstrap />
        <SafeAreaView
          edges={['top', 'right', 'bottom', 'left']}
          style={{ flex: 1, backgroundColor: colors.background }}
        >
          <StatusBar style="light" />
          <View style={styles.appFrame}>
            <AppNavigator />
          </View>
        </SafeAreaView>
      </Provider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  appFrame: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    backgroundColor: colors.background,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  fontError: {
    flex: 1,
    padding: 28,
    justifyContent: 'center',
    gap: 12,
    backgroundColor: colors.background,
  },
  fontErrorTitle: {
    color: colors.text,
    fontFamily: fonts.semibold,
    fontSize: 17,
  },
  fontErrorText: {
    color: colors.danger,
    fontFamily: fonts.regular,
    fontSize: 13,
  },
});
