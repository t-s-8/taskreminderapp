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

link to download the android apk file
https://expo.dev/artifacts/eas/3RhV9vCH4NtccSMcsgpEPo.apk
