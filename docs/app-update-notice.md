# App update notice

The Android app checks this public file when the main menu opens:

`https://raw.githubusercontent.com/ali-tz-2004/mastermind/master/public/app-update.json`

It compares `latestVersionCode` with the installed Android `versionCode`. If the remote value is higher, the app offers to open the Cafe Bazaar listing. Network failures do not block gameplay.

For each release, increment `versionCode` in `android/app/build.gradle`. After the new version is available in Cafe Bazaar, set `latestVersionCode` here to that published code and merge the change. This prompts users on earlier versions that already include the checker.

The already-published app cannot show this notice because it does not contain the checker; Cafe Bazaar's own update notification covers the first release that introduces it.
