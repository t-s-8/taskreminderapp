import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export function configureNotifications() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });

  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('reminders', {
      name: 'Reminders',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#7c5cff',
    });
  }
}

export async function requestPermissions() {
  const settings = await Notifications.getPermissionsAsync();
  if (!settings.granted) {
    await Notifications.requestPermissionsAsync();
  }
}

/**
 * Schedules a repeating local notification for a task.
 * Returns the scheduled notificationId.
 */
export async function scheduleTaskReminder(task) {
  const seconds = Math.max(60, Math.floor(task.intervalMinutes * 60));
  const id = await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Task reminder',
      body: task.name,
      sound: true,
      data: { taskId: task.id },
    },
    trigger: {
      seconds,
      repeats: true,
      channelId: 'reminders',
    },
  });
  return id;
}

export async function cancelTaskReminder(notificationId) {
  if (!notificationId) return;
  try {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  } catch {}
}

export async function cancelAllReminders() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}
