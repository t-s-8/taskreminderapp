import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = '@taskreminder:tasks';
const LAST_ROLLOVER_KEY = '@taskreminder:lastRollover';

export async function loadTasks() {
  try {
    const raw = await AsyncStorage.getItem(TASKS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function saveTasks(tasks) {
  await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

export async function getLastRolloverDate() {
  return await AsyncStorage.getItem(LAST_ROLLOVER_KEY);
}

export async function setLastRolloverDate(dateStr) {
  await AsyncStorage.setItem(LAST_ROLLOVER_KEY, dateStr);
}
