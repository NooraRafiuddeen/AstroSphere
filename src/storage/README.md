# Storage

Authentication tokens are stored with Expo SecureStore on iOS and Android. The app validates the access token with DummyJSON when it starts and attempts a refresh when needed.

Web previews keep tokens in module memory only because SecureStore is unavailable on web. A browser refresh clears the session; tokens are never written to browser storage.

Favourites, journal notes, and photo references remain in Redux memory and reset when the app restarts or the user signs out. Passwords are never stored in Redux state, and Redux DevTools are disabled so login credentials are not captured in action history.
