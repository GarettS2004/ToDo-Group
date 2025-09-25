import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';

type Task = {
  id: string;
  title: string;
  done: boolean;
};

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'done'>('all');

  const filtered = useMemo(() => {
    if (filter === 'active') return tasks.filter(t => !t.done);
    if (filter === 'done')   return tasks.filter(t =>  t.done);
    return tasks;
  }, [tasks, filter]);

  function addTask() {
    const title = text.trim();
    if (!title) return;
    setTasks(prev => [{ id: String(Date.now()), title, done: false }, ...prev]);
    setText('');
  }

  function toggleTask(id: string) {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTask(id: string) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  const remainingCount = tasks.filter(t => !t.done).length;

  return (
    <ThemedView style={styles.screen}>
      <ThemedText type="title" style={styles.title}>My Tasks</ThemedText>
      <ThemedText type="default" style={styles.subtitle}>
        {remainingCount} {remainingCount === 1 ? 'task' : 'tasks'} remaining
      </ThemedText>

      {/* Add Task */}
      <View style={styles.addRow}>
        <TextInput
          placeholder="Add a task…"
          value={text}
          onChangeText={setText}
          onSubmitEditing={addTask}
          returnKeyType="done"
          style={styles.input}
        />
        <Pressable onPress={addTask} style={styles.addBtn}>
          <ThemedText type="link">Add</ThemedText>
        </Pressable>
      </View>

      {/* Filters */}
      <View style={styles.filters}>
        <FilterChip label="All"    active={filter === 'all'}    onPress={() => setFilter('all')} />
        <FilterChip label="Active" active={filter === 'active'} onPress={() => setFilter('active')} />
        <FilterChip label="Done"   active={filter === 'done'}   onPress={() => setFilter('done')} />
      </View>

      {/* Task list */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingVertical: 8 }}
        ListEmptyComponent={
          <ThemedText type="default" style={{ opacity: 0.6, textAlign: 'center', marginTop: 32 }}>
            No tasks yet. Add one above!
          </ThemedText>
        }
        renderItem={({ item }) => (
          <ThemedView style={[styles.taskRow, item.done && styles.taskRowDone]}>
            <Pressable onPress={() => toggleTask(item.id)} style={styles.checkbox}>
              <ThemedText type="default">{item.done ? '✓' : ''}</ThemedText>
            </Pressable>
            <ThemedText
              type="default"
              style={[styles.taskTitle, item.done && styles.taskTitleDone]}
              onPress={() => toggleTask(item.id)}
            >
              {item.title}
            </ThemedText>
            <Pressable onPress={() => deleteTask(item.id)} style={styles.deleteBtn}>
              <ThemedText type="link">Delete</ThemedText>
            </Pressable>
          </ThemedView>
        )}
      />
    </ThemedView>
  );
}

function FilterChip({
  label,
  active,
  onPress,
}: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && styles.chipActive]}>
      <ThemedText type="default" style={[styles.chipText, active && styles.chipTextActive]}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
    gap: 8,
  },
  title: {
    fontSize: 28,
  },
  subtitle: {
    marginBottom: 8,
    opacity: 0.7,
  },
  addRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
  },
  addBtn: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
  },
  filters: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
    marginBottom: 4,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  chipActive: {
    borderWidth: 2,
  },
  chipText: { opacity: 0.85 },
  chipTextActive: { fontWeight: '700' },

  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    marginVertical: 6,
    gap: 12,
  },
  taskRowDone: {
    opacity: 0.6,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    justifyContent: 'center',
  },
  taskTitle: {
    flex: 1,
  },
  taskTitleDone: {
    textDecorationLine: 'line-through',
  },
  deleteBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
  },
});

