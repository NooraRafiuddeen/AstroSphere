# Preview smoke checks

There is no automated test runner configured. Sign in with the DummyJSON demo account (`emilys` / `emilyspass`), verify Home loads articles from the Spaceflight News API, open a story and confirm its publisher link, then toggle favourites and edit a journal note.

Check feed loading, retry after a failed request, empty results, and offline behavior. On a device, disconnect and reconnect to verify the feed refreshes; pull down on Home to refresh manually. Also try invalid article IDs and confirm they show a not-found state.

Recheck authentication/profile, logout, and protected routes. On iOS/Android, restart to verify SecureStore session restoration. Web tokens remain in memory and reset when the browser reloads.

For favourite persistence, save an article, reload or restart the app, and sign in with the same account to confirm it is restored. Remove that article, restart again, and verify it stays removed. Repeat with a different DummyJSON user to confirm favourites are isolated by user ID. The saved article card should still display from local storage when offline.

For journal persistence, open a favourite story, add and edit a note, attach a camera or gallery photo, and save. Restart the app and confirm the note and photo remain on Article Details. Replace and remove the photo, then delete the journal entry and verify its photo is no longer referenced or retained. Sign in as a different user to verify entries are isolated. On web, verify an attachment survives a page reload using IndexedDB; camera behavior depends on browser support and browser site permissions. On iOS/Android, test permission denial and the settings guidance on a physical device.
