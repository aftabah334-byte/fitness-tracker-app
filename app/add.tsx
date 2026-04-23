import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const categories = ['Strength', 'Cardio', 'Core', 'Flexibility'];
const emojis = ['💪', '🏃', '🦵', '🧘', '⭐', '🏋️', '🤸', '🚴'];

export default function AddExerciseScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('');

  const handleSave = () => {
    if (!name || !selectedCategory || !selectedEmoji) {
      Alert.alert('Error', 'Please fill name, category and select an emoji!');
      return;
    }
    Alert.alert('Success! 🎉', `"${name}" exercise added successfully!`, [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>➕ Add New Exercise</Text>

      {/* Name */}
      <View style={styles.card}>
        <Text style={styles.label}>Exercise Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Pull Ups"
          value={name}
          onChangeText={setName}
        />
      </View>

      {/* Description */}
      <View style={styles.card}>
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Describe the exercise..."
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
        />
      </View>

      {/* Category */}
      <View style={styles.card}>
        <Text style={styles.label}>Category *</Text>
        <View style={styles.optionRow}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.optionBtn,
                selectedCategory === cat && styles.optionBtnActive,
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedCategory === cat && styles.optionTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Emoji */}
      <View style={styles.card}>
        <Text style={styles.label}>Pick an Emoji *</Text>
        <View style={styles.optionRow}>
          {emojis.map((em) => (
            <TouchableOpacity
              key={em}
              style={[
                styles.emojiBtn,
                selectedEmoji === em && styles.emojiBtnActive,
              ]}
              onPress={() => setSelectedEmoji(em)}
            >
              <Text style={styles.emojiText}>{em}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.saveBtnText}>💾 Save Exercise</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelBtn} onPress={() => router.back()}>
        <Text style={styles.cancelBtnText}>Cancel</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8', padding: 16 },
  heading: { fontSize: 24, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 3,
  },
  label: { fontSize: 15, fontWeight: '600', color: '#333', marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 15,
    color: '#333',
  },
  textArea: { height: 100, textAlignVertical: 'top' },
  optionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  optionBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#f9f9f9',
  },
  optionBtnActive: { backgroundColor: '#4f46e5', borderColor: '#4f46e5' },
  optionText: { fontSize: 14, color: '#555' },
  optionTextActive: { color: '#fff', fontWeight: 'bold' },
  emojiBtn: {
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#f9f9f9',
  },
  emojiBtnActive: { backgroundColor: '#4f46e5', borderColor: '#4f46e5' },
  emojiText: { fontSize: 24 },
  saveBtn: {
    backgroundColor: '#4f46e5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  cancelBtn: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  cancelBtnText: { color: '#888', fontSize: 15 },
});