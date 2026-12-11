# Preview smoke checks

There is no automated test runner configured. Sign in with the DummyJSON demo account (`emilys` / `emilyspass`), verify Home loads articles from the Spaceflight News API, open a story and confirm its publisher link, then toggle favourites and edit a journal note.

Check feed loading, retry after a failed request, empty results, and offline behavior. On a device, disconnect and reconnect to verify the feed refreshes; pull down on Home to refresh manually. Also try invalid article IDs and confirm they show a not-found state.

Recheck authentication/profile, logout, and protected routes. On iOS/Android, restart to verify SecureStore session restoration. Web tokens remain in memory and reset when the browser reloads. Favourites and journal entries are temporary Redux state and reset on sign-out or app restart.
