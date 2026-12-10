# SpeedBus

SpeedBus records STM bus trip speed and location in the browser. The site at the repository root remains the web/PWA version.

## Android background recording

The Android build wraps the same web interface in Capacitor and uses Android's foreground location service. A persistent SpeedBus notification stays visible during an active trip. Trip observations continue to be stored on the device in the browser's local storage; the app does not upload them.

### Build the Android app

Install Node.js 22 or later, Android Studio 2026.1.4 or later, and Android SDK Platform 37 or later. From the repository root, run:

```sh
npm install
npm run android:init
npm run android:build
```

The debug APK is created at `android/app/build/outputs/apk/debug/app-debug.apk`. Open the generated `android` project in Android Studio if you want to run it on a device or create a signed release build. On Windows, use `gradlew.bat assembleDebug` from the `android` directory.

On first use, allow precise location and notifications. Start a trip while SpeedBus is open; Android then shows the foreground tracking notification, and you can switch apps or lock the screen. Return to SpeedBus and tap **STOP TRIP** when the ride ends. If Android's battery controls still stop updates, set SpeedBus battery use to **Unrestricted**.

### Web/PWA behavior

The root website remains a standalone web/PWA deployment; the generated Android files do not replace it. A browser may pause GPS updates when its page is hidden or the screen is off, so background recording is supported by the Android app build rather than guaranteed by the PWA.

After merging this change to the default branch, build an installable debug APK in GitHub by opening **Actions**, running **Build Android debug APK**, then downloading the `speedbus-android-debug` artifact.
