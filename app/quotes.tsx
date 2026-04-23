import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface Quote {
  q: string;
  a: string;
}

export default function QuotesScreen() {
  const router = useRouter();
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchQuotes = async () => {
    try {
      const res = await fetch('https://zenquotes.io/api/quotes');
      const data = await res.json();
      setQuotes(data.slice(0, 10));
    } catch (error) {
      setQuotes([
        { q: 'Push yourself, because no one else is going to do it for you.', a: 'Unknown' },
        { q: 'Success is what comes after you stop making excuses.', a: 'Luis Galarza' },
        { q: 'The body achieves what the mind believes.', a: 'Unknown' },
        { q: 'Wake up with determination. Go to bed with satisfaction.', a: 'Unknown' },
        { q: 'Do something today that your future self will thank you for.', a: 'Unknown' },
      ]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchQuotes();
  };

  const colors = ['#4f46e5', '#7c3aed', '#db2777', '#059669', '#d97706'];

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <Text style={styles.heading}>💬 Motivational Quotes</Text>
      <Text style={styles.subheading}>Pull down to refresh for new quotes!</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#4f46e5" style={{ marginTop: 40 }} />
      ) : (
        quotes.map((quote, index) => (
          <View
            key={index}
            style={[styles.card, { borderLeftColor: colors[index % colors.length] }]}
          >
            <Text style={styles.quoteText}>"{quote.q}"</Text>
            <Text style={styles.author}>— {quote.a}</Text>
          </View>
        ))
      )}

      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backBtnText}>← Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8', padding: 16 },
  heading: { fontSize: 24, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 4 },
  subheading: { fontSize: 13, color: '#888', marginBottom: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 5,
    elevation: 3,
  },
  quoteText: { fontSize: 15, color: '#333', lineHeight: 24, fontStyle: 'italic' },
  author: { fontSize: 13, color: '#888', marginTop: 8, fontWeight: '600' },
  backBtn: {
    backgroundColor: '#4f46e5',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 30,
  },
  backBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});