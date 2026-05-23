import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  AppState,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import TaskCard from '../components/TaskCard';
import FloatingAddButton from '../components/FloatingAddButton';
import AddTaskModal from '../components/AddTaskModal';
import {
  loadTasks,
  saveTasks,
  getLastRolloverDate,
  setLastRolloverDate,
} from '../storage/storage';
import {
  scheduleTaskReminder,
  cancelTaskReminder,
} from '../notifications/notifications';
import { todayKey } from '../utils/date';

export default function HomeScreen() {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Initial load + rollover
  useEffect(() => {
    (async () => {
      const stored = await loadTasks();
      const rolled = await applyMidnightRollover(stored);
      setTasks(rolled);
      setLoaded(true);
    })();
  }, []);

  // Persist whenever tasks change
  useEffect(() => {
    if (loaded) saveTasks(tasks);
  }, [tasks, loaded]);

  // Re-check rollover when app returns to foreground
  useEffect(() => {
    const sub = AppState.addEventListener('change', async (state) => {
      if (state === 'active') {
        const stored = await loadTasks();
        const rolled = await applyMidnightRollover(stored);
        setTasks(rolled);
      }
    });
    return () => sub.remove();
  }, []);

  const addTask = useCallback(async ({ name, intervalMinutes }) => {
    const id = Date.now().toString();
    const notificationId = await scheduleTaskReminder({
      id,
      name,
      intervalMinutes,
    });
    const newTask = {
      id,
      name,
      intervalMinutes,
      completed: false,
      createdAt: new Date().toISOString(),
      dayKey: todayKey(),
      notificationId,
    };
    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const toggleTask = useCallback(async (task) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t))
    );
    if (!task.completed) {
      // becoming completed → stop reminders
      await cancelTaskReminder(task.notificationId);
      setTasks((prev) =>
        prev.map((t) =>
          t.id === task.id ? { ...t, notificationId: null } : t
        )
      );
    } else {
      // re-activating → reschedule
      const nid = await scheduleTaskReminder(task);
      setTasks((prev) =>
        prev.map((t) =>
          t.id === task.id ? { ...t, notificationId: nid } : t
        )
      );
    }
  }, []);

  const deleteTask = useCallback(async (task) => {
    await cancelTaskReminder(task.notificationId);
    setTasks((prev) => prev.filter((t) => t.id !== task.id));
  }, []);

  const stats = useMemo(() => {
    const done = tasks.filter((t) => t.completed).length;
    return { done, total: tasks.length };
  }, [tasks]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Today</Text>
        <Text style={styles.sub}>
          {stats.total === 0
            ? 'No tasks yet — add one to get started'
            : `${stats.done} of ${stats.total} completed`}
        </Text>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(t) => t.id}
        renderItem={({ item }) => (
          <TaskCard task={item} onToggle={toggleTask} onDelete={deleteTask} />
        )}
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 140 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>✨</Text>
            <Text style={styles.emptyText}>Your day is a clean slate.</Text>
          </View>
        }
      />

      <FloatingAddButton onPress={() => setShowModal(true)} />

      <AddTaskModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        onAdd={addTask}
      />
    </SafeAreaView>
  );
}

/**
 * At midnight:
 *  - remove completed tasks
 *  - keep incomplete tasks but bump their dayKey to today (they "move" to the new day)
 */
async function applyMidnightRollover(tasks) {
  const today = todayKey();
  const last = await getLastRolloverDate();
  if (last === today) return tasks;

  const next = tasks
    .filter((t) => !t.completed)
    .map((t) => ({ ...t, dayKey: today }));

  await setLastRolloverDate(today);
  await saveTasks(next);
  return next;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: 24, paddingTop: 12, paddingBottom: 18 },
  greeting: { color: colors.text, fontSize: 32, fontWeight: '700', letterSpacing: -0.5 },
  sub: { color: colors.textMuted, fontSize: 14, marginTop: 4 },
  empty: { alignItems: 'center', marginTop: 120 },
  emptyEmoji: { fontSize: 40, marginBottom: 8 },
  emptyText: { color: colors.textMuted, fontSize: 15 },
});
