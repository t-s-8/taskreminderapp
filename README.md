# TaskReminder — Expo App

A clean, minimal dark-themed daily task app with repeating local push notifications. No login, no cloud — everything is stored on-device with AsyncStorage.

## Features

- Add daily tasks with a custom repeating reminder interval (30 min / 1 hr / 2 hr / 4 hr)
- Mark tasks complete — notifications automatically stop
- Delete tasks
- Local push notifications repeat until the task is completed
- At midnight: completed tasks disappear, incomplete tasks roll over to the next day
- Modern minimal UI, dark theme, smooth Reanimated animations
- Floating bottom add button

## Tech Stack

- React Native + Expo (SDK 51)
- expo-notifications (local notifications)
- @react-native-async-storage/async-storage
- react-native-reanimated
- JavaScript (no TypeScript), functional components only

## Folder structure

```
taskreminder-app/
├── App.js
├── app.json
├── babel.config.js
├── package.json
└── src/
    ├── components/
    │   ├── AddTaskModal.js
    │   ├── FloatingAddButton.js
    │   └── TaskCard.js
    ├── notifications/
    │   └── notifications.js
    ├── screens/
    │   └── HomeScreen.js
    ├── storage/
    │   └── storage.js
    ├── theme/
    │   └── colors.js
    └── utils/
        └── date.js
```

## Setup

1. **Install Node 18+** and the Expo CLI is bundled via `npx`.

2. **Install dependencies**
   ```bash
   cd taskreminder-app
   npm install
   ```

3. **Start the dev server**
   ```bash
   npx expo start
   ```

4. **Run on a real device** (recommended — local notifications work best on device):
   - Install the **Expo Go** app on iOS or Android.
   - Scan the QR code shown in the terminal.

   Or run on a simulator:
   ```bash
   npx expo start --ios     # iOS Simulator (macOS only)
   npx expo start --android # Android Emulator
   ```

5. **Grant notification permission** when prompted on first launch.

## Notes about notifications

- Repeating local notifications use `Notifications.scheduleNotificationAsync` with `{ seconds, repeats: true }`. The minimum repeat interval enforced by iOS is **60 seconds**.
- On Android 13+ the user must grant the POST_NOTIFICATIONS runtime permission (handled automatically by `expo-notifications`).
- When a task is marked complete, its scheduled notification is canceled. When un-completed, it is re-scheduled.
- **Expo Go limitation (SDK 53+):** if you are on a newer Expo SDK, remote/full notification features require a development build. For this app (SDK 51) all notification APIs used work in Expo Go.

## Midnight rollover

The app checks the current date on launch and whenever it returns to the foreground:
- If the stored "last rollover date" is not today, completed tasks are removed and incomplete tasks have their `dayKey` set to today.
- This keeps the data fully local without needing a background task.

## Build a standalone app (optional)

```bash
npm install -g eas-cli
eas build --platform android
eas build --platform ios
```

Enjoy your clean little reminder app.
