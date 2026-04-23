import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const allExercises = [
  { id: '1', name: 'Push Ups', category: 'Strength', emoji: '💪' },
  { id: '2', name: 'Running', category: 'Cardio', emoji: '🏃' },
  { id: '3', name: 'Squats', category: 'Strength', emoji: '🦵' },
  { id: '4', name: 'Plank', category: 'Core', emoji: '🧘' },
  { id: '5', name: 'Jumping Jacks', category: 'Cardio', emoji: '⭐' },
  { id: '6', name: 'Bicep Curls', category: 'Strength', emoji: '🏋️' },
];

export default function CompletedScreen() {
  const router = useRouter();
  const [completed, setCompleted] = useState<string[]>([]);

  const toggleComplete = (id: string) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>✅ Mark as Completed</Text>
      <Text style={styles.subheading}>
        {completed.length} / {allExercises.length} completed today
      </Text>

      {/* Progress Bar */}
      <View style={styles.progressBg}>
        <View
          style={[
            styles.progressFill,
            { width: `${(completed.length / allExercises.length) * 100}%` },
          ]}
        />
      </View>

      <FlatList
        data={allExercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const isDone = completed.includes(item.id);
          return (
            <TouchableOpacity
              style={[styles.card, isDone && styles.cardDone]}
              onPress={() => toggleComplete(item.id)}
            >
              <Text style={styles.emoji}>{item.emoji}</Text>
              <View style={styles.info}>
                <Text style={[styles.name, isDone && styles.nameDone]}>
                  {item.name}
                </Text>
                <Text style={styles.category}>{item.category}</Text>
              </View>
              <Text style={styles.check}>{isDone ? '✅' : '⬜'}</Text>
            </TouchableOpacity>
          );
        }}
      />

      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backBtnText}>← Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8', padding: 16 },
  heading: { fontSize: 24, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 4 },
  subheading: { fontSize: 14, color: '#888', marginBottom: 10 },
  progressBg: {
    height: 10,
    backgroundColor: '#ddd',
    borderRadius: 10,
    marginBottom: 16,
    overflow: 'hidden',
  },
  progressFill: {
    height: 10,
    backgroundColor: '#4f46e5',
    borderRadius: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
  },
  cardDone: { backgroundColor: '#eef2ff' },
  emoji: { fontSize: 30, marginRight: 14 },
  info: { flex: 1 },
  name: { fontSize: 17, fontWeight: '600', color: '#1a1a2e' },
  nameDone: { textDecorationLine: 'line-through', color: '#888' },
  category: { fontSize: 13, color: '#888', marginTop: 2 },
  check: { fontSize: 22 },
  backBtn: {
    backgroundColor: '#4f46e5',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  backBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});