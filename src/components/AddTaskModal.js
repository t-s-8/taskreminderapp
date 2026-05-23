import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { colors } from '../theme/colors';

const INTERVAL_OPTIONS = [
  { label: '30 min', minutes: 30 },
  { label: '1 hour', minutes: 60 },
  { label: '2 hours', minutes: 120 },
  { label: '4 hours', minutes: 240 },
];

export default function AddTaskModal({ visible, onClose, onAdd }) {
  const [name, setName] = useState('');
  const [interval, setInterval] = useState(60);

  const reset = () => {
    setName('');
    setInterval(60);
  };

  const submit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd({ name: trimmed, intervalMinutes: interval });
    reset();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.center}
        >
          <Pressable style={styles.sheet} onPress={() => {}}>
            <Text style={styles.title}>New Task</Text>

            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="What do you need to do?"
              placeholderTextColor={colors.textMuted}
              style={styles.input}
              autoFocus
            />

            <Text style={styles.label}>Reminder interval</Text>
            <View style={styles.options}>
              {INTERVAL_OPTIONS.map((opt) => {
                const active = opt.minutes === interval;
                return (
                  <Pressable
                    key={opt.minutes}
                    onPress={() => setInterval(opt.minutes)}
                    style={[styles.opt, active && styles.optActive]}
                  >
                    <Text
                      style={[
                        styles.optText,
                        active && styles.optTextActive,
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.actions}>
              <Pressable
                style={[styles.btn, styles.btnGhost]}
                onPress={() => {
                  reset();
                  onClose();
                }}
              >
                <Text style={styles.btnGhostText}>Cancel</Text>
              </Pressable>
              <Pressable style={[styles.btn, styles.btnPrimary]} onPress={submit}>
                <Text style={styles.btnPrimaryText}>Add task</Text>
              </Pressable>
            </View>
          </Pressable>
        </KeyboardAvoidingView>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
  },
  center: { padding: 20 },
  sheet: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: { color: colors.text, fontSize: 20, fontWeight: '700', marginBottom: 16 },
  input: {
    backgroundColor: colors.surfaceAlt,
    color: colors.text,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  label: { color: colors.textMuted, marginTop: 18, marginBottom: 10, fontSize: 13 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  opt: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  optActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  optText: { color: colors.textMuted, fontSize: 13, fontWeight: '500' },
  optTextActive: { color: '#fff' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 22 },
  btn: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: 12 },
  btnGhost: { backgroundColor: 'transparent' },
  btnGhostText: { color: colors.textMuted, fontWeight: '600' },
  btnPrimary: { backgroundColor: colors.primary },
  btnPrimaryText: { color: '#fff', fontWeight: '700' },
});
