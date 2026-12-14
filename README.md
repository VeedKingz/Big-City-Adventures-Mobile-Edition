# Big City Adventures: Mobile Edition

An original native Android hidden-object and postcard puzzle game built with Kotlin and Jetpack Compose (`android-app/`), paired with an interactive browser preview (`src/`).

## Build the Android APK on GitHub

1. Push this repository to GitHub (including `.github/workflows/build-android-apk.yml` and `android-app/`).
2. Open the **Actions** tab in your GitHub repository.
3. Wait for **Build Android APK** to finish (or trigger it manually via **Run workflow**).
4. Download **BigCityAdventures-MobileEdition-debug-apk** from the workflow run's **Artifacts** section and install `app-debug.apk` on your Android device.

## Local Android Studio Build

Open the `android-app/` folder in Android Studio (JDK 17, Android SDK 34) and run the `app` configuration on an emulator or physical Android device.
