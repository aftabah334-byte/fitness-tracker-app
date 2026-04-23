import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Fitness Tracker' }} />
      <Stack.Screen name="detail" options={{ title: 'Exercise Detail' }} />
      <Stack.Screen name="add" options={{ title: 'Add Exercise' }} />
      <Stack.Screen name="completed" options={{ title: 'Completed' }} />
      <Stack.Screen name="quotes" options={{ title: 'Quotes' }} />
    </Stack>
  );
}