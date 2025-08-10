# Emperor Chat — Super Simple APK Test Build

This is a minimal Expo project so you can produce an Android APK quickly.

## 1) Requirements
- Node.js LTS (install from nodejs.org)
- A free Expo account

## 2) Install deps
```
npm i
```

## 3) Configure EAS (first time only)
```
npx expo install eas-cli
eas login
eas build:configure
```
- When asked for the Android package, keep `com.yourname.emperorchat` or change it.

## 4) Build a universal APK (off-store)
```
eas build -p android --profile production --apk
```
- When finished, you'll get a download link. That APK installs directly on Android.

## 5) Test
- Send the APK to your phone and open it. If you see the Emperor Chat screen and the Test Button works → success.

## Notes
- You can rename the app later in `app.json` → `expo.name` and `android.package`.
- This project is intentionally tiny so you can succeed without extra setup.
- When you're ready, we can swap in the full chat app code.
