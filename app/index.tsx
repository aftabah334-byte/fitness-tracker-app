import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const exercises = [
  { id: '1', name: 'Push Ups', category: 'Strength', emoji: '💪', description: 'Push Ups are one of the most effective bodyweight exercises for building upper body strength. They primarily target the chest (pectorals), shoulders (deltoids), and triceps. To perform a push up, start in a plank position with hands shoulder-width apart. Lower your body until your chest nearly touches the floor, then push back up. Beginners can start with 3 sets of 10 reps and gradually increase.' },
  { id: '2', name: 'Running', category: 'Cardio', emoji: '🏃', description: 'Running is one of the best cardiovascular exercises that improves heart health, burns calories, and boosts mental health. It strengthens leg muscles including quads, hamstrings, and calves. Start with 15-20 minutes at a comfortable pace and gradually increase distance. Always warm up before running and wear proper running shoes to avoid injury.' },
  { id: '3', name: 'Squats', category: 'Strength', emoji: '🦵', description: 'Squats are a fundamental lower body exercise that targets the quadriceps, hamstrings, glutes, and core muscles. Stand with feet shoulder-width apart, then lower your body as if sitting in a chair until thighs are parallel to the floor. Keep your back straight and knees behind your toes. Squats improve balance, flexibility, and overall leg strength.' },
  { id: '4', name: 'Plank', category: 'Core', emoji: '🧘', description: 'The Plank is an isometric core exercise that strengthens the abdominals, back, shoulders, and glutes simultaneously. Hold a push-up position with arms straight or on forearms, keeping your body in a straight line from head to heels. Start by holding for 20-30 seconds and work up to 60 seconds or more. Regular planking improves posture and reduces back pain.' },
  { id: '5', name: 'Jumping Jacks', category: 'Cardio', emoji: '⭐', description: 'Jumping Jacks are a full-body cardio exercise that increases heart rate, improves coordination, and burns calories. Start standing with feet together and arms at sides. Jump while spreading legs and raising arms overhead, then jump back to starting position. They are great for warming up before a workout and can be done anywhere without any equipment.' },
  { id: '6', name: 'Bicep Curls', category: 'Strength', emoji: '🏋️', description: 'Bicep Curls are an isolation exercise specifically targeting the bicep muscles in the upper arm. Hold dumbbells with palms facing forward, then curl the weights up toward your shoulders while keeping elbows close to your body. Slowly lower back down for one complete rep. This exercise builds arm strength and muscle definition. Recommended weight for beginners is 5-10 kg.' },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* TOP NAV BUTTONS */}
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.navBtn} onPress={() => router.push('/completed')}>
          <Text style={styles.navBtnText}>✅ Completed</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navBtn} onPress={() => router.push('/quotes')}>
          <Text style={styles.navBtnText}>💬 Quotes</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>🏋️ My Exercises</Text>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({ 
              pathname: '/detail', 
              params: { 
                name: item.name, 
                category: item.category, 
                emoji: item.emoji, 
                description: item.description 
              } 
            })}
          >
            <Text style={styles.emoji}>{item.emoji}</Text>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.category}>{item.category}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity style={styles.addBtn} onPress={() => router.push('/add')}>
        <Text style={styles.addBtnText}>+ Add Exercise</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f0f5', padding: 16 },
  navBar: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  navBtn: { backgroundColor: '#4f46e5', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20 },
  navBtnText: { color: '#fff', fontWeight: '600', fontSize: 13 },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 16 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 16, borderRadius: 16, marginBottom: 12, elevation: 2 },
  emoji: { fontSize: 36, marginRight: 16 },
  name: { fontSize: 18, fontWeight: '600' },
  category: { fontSize: 14, color: '#888' },
  addBtn: { backgroundColor: '#4f46e5', padding: 16, borderRadius: 16, alignItems: 'center', marginTop: 8 },
  addBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});