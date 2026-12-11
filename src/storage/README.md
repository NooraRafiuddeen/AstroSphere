# Storage

Authentication tokens are stored with Expo SecureStore on iOS and Android. The app validates the access token with DummyJSON when it starts and attempts a refresh when needed.

Web previews keep tokens in module memory only because SecureStore is unavailable on web. A browser refresh clears the session; tokens are never written to browser storage.

Favourites are stored as article records in AsyncStorage under a key scoped to the DummyJSON user ID. Signing out clears the active Redux favourites but leaves the saved records intact for that account. The Favourites screen can display the saved article details without an API request.

AsyncStorage contains public article data only; authentication tokens and passwords are never stored there. Journal notes and photo references remain in Redux memory and reset when the app restarts or the user signs out. Redux DevTools are disabled so login credentials are not captured in action history.
