# Preview smoke checks

There is no automated test runner configured. For auth checks, use the DummyJSON demo login shown on the Login screen (`emilys` / `emilyspass`), try invalid and empty credentials, register with mismatched passwords, and verify that a simulated registration returns to Login with an explanation that it does not create a usable account.

After login, verify the authenticated name and username on Home and Profile, then log out and confirm protected routes are no longer available. On iOS/Android, restart the app to verify SecureStore session restoration. On web, refresh to confirm the in-memory session resets.

Favourites, journal editing, article navigation, and discover loading/error/empty previews remain temporary and can be checked in the app.
