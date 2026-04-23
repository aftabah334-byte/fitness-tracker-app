import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const exerciseImages: { [key: string]: string } = {
  'Push Ups': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
  'Running': 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=400',
  'Squats': 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400',
  'Plank': 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?w=400',
  'Jumping Jacks': 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400',
  'Bicep Curls': 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400',
};

export default function DetailScreen() {
  const { name, category, emoji, description } = useLocalSearchParams();
  const router = useRouter();
  const imageUrl = exerciseImages[name as string];

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <Text style={styles.emoji}>{emoji}</Text>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.category}>Category: {category}</Text>
        <Text style={styles.descTitle}>About this Exercise:</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f0f5' },
  backBtn: { padding: 16 },
  backText: { fontSize: 16, color: '#4f46e5', fontWeight: '600' },
  image: { width: '100%', height: 250 },
  content: { padding: 20 },
  emoji: { fontSize: 40, marginBottom: 8 },
  name: { fontSize: 28, fontWeight: 'bold', marginBottom: 4 },
  category: { fontSize: 16, color: '#4f46e5', fontWeight: '600', marginBottom: 16 },
  descTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  description: { fontSize: 16, color: '#444', lineHeight: 24 },
});