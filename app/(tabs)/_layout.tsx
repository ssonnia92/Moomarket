import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerTintColor: '#0f766e', tabBarActiveTintColor: '#0f766e' }}>
      <Tabs.Screen name="index" options={{ title: 'Productos' }} />
      <Tabs.Screen name="supermarkets" options={{ title: 'Supermercados' }} />
    </Tabs>
  );
}
