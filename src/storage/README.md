# Storage

Authentication tokens are stored with Expo SecureStore on iOS and Android. The app validates the access token with DummyJSON when it starts and attempts a refresh when needed.

Web previews keep tokens in module memory only because SecureStore is unavailable on web. A browser refresh clears the session; tokens are never written to browser storage.

Favourites are stored as article records in AsyncStorage under a key scoped to the DummyJSON user ID. Signing out clears the active Redux favourites but leaves the saved records intact for that account. The Favourites screen can display the saved article details without an API request.

Journal entries are stored separately in AsyncStorage under `astrosphere.journal.v1.<userId>`. Each record includes its owner user ID and article ID, and the Redux journal state is cleared on sign-out and restored only after the matching user authenticates. Journal writes are blocked until the saved data has loaded successfully, so a failed read cannot overwrite existing entries.

On iOS and Android, selected photos are copied from the picker cache into the app's document directory in `astrosphere-journal-photos`; only that persistent file URI is stored with the journal entry. On web, the binary is stored in IndexedDB and AsyncStorage keeps a stable `astrosphere-photo://` key. A temporary browser blob URL is created only while displaying the photo and is never persisted. Replaced or deleted photos are removed only after checking all saved journal records for references.

ImagePicker opens the browser's image chooser on web. Camera capture depends on browser support and browser site permissions; Expo's native permission requests do not apply on web. On iOS and Android, denied permissions are explained in the journal and users who cannot be prompted again can open device settings.

AsyncStorage is local device storage and is not encrypted or synced to an account server. Authentication tokens and passwords are never stored there. Redux DevTools are disabled so login credentials are not captured in action history.
