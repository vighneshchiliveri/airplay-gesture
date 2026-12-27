# AirWave gesture player
Needs Node.js 22 and internet for the first setup.

Desktop: `npm install`, then `npm run desktop`. Windows .exe: `npm run build:win` (output in dist).

Android (needs Android Studio): `npm install`, `npm run android:init` once, then `npx cap open android` and press Run.
After changing files in www: `npm run android:sync`.

Without Android Studio: upload this folder to a GitHub repository and download the APK and EXE from the Actions tab.
