import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  FadeIn,
  Layout,
} from 'react-native-reanimated';
import { colors } from '../theme/colors';
import { formatInterval } from '../utils/date';

export default function TaskCard({ task, onToggle, onDelete }) {
  const scale = useSharedValue(1);
  const completed = task.completed;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: withTiming(completed ? 0.55 : 1, { duration: 250 }),
  }));

  return (
    <Animated.View
      entering={FadeIn.duration(250)}
      layout={Layout.springify()}
      style={[styles.card, animatedStyle]}
    >
      <Pressable
        onPress={() => onToggle(task)}
        onPressIn={() => (scale.value = withSpring(0.97))}
        onPressOut={() => (scale.value = withSpring(1))}
        style={styles.pressable}
      >
        <View style={[styles.check, completed && styles.checkOn]}>
          {completed && <Text style={styles.checkMark}>✓</Text>}
        </View>

        <View style={styles.body}>
          <Text
            style={[styles.name, completed && styles.nameDone]}
            numberOfLines={2}
          >
            {task.name}
          </Text>
          <View style={styles.metaRow}>
            <View style={styles.pill}>
              <Text style={styles.pillText}>{formatInterval(task.intervalMinutes)}</Text>
            </View>
            <Text style={styles.status}>
              {completed ? 'Completed' : 'Active'}
            </Text>
          </View>
        </View>

        <Pressable hitSlop={10} onPress={() => onDelete(task)} style={styles.delete}>
          <Text style={styles.deleteText}>✕</Text>
        </Pressable>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    marginHorizontal: 20,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pressable: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 14,
  },
  check: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkOn: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkMark: { color: '#fff', fontSize: 14, fontWeight: '700' },
  body: { flex: 1 },
  name: { color: colors.text, fontSize: 16, fontWeight: '600' },
  nameDone: { textDecorationLine: 'line-through', color: colors.textMuted },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 10 },
  pill: {
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  pillText: { color: colors.primarySoft, fontSize: 12, fontWeight: '500' },
  status: { color: colors.textMuted, fontSize: 12 },
  delete: { padding: 6 },
  deleteText: { color: colors.danger, fontSize: 16, fontWeight: '600' },
});
