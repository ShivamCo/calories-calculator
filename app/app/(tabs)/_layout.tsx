import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons'

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen 
      name="home/index" options={{ 
        title: 'Home',

        tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'home-sharp' : 'home-outline'} color={color} size={24} />
          ),
        
        }} />
      <Tabs.Screen name="about/index" options={{ 
        title: 'About',
        tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'fitness' : 'fitness-outline'} color={color} size={24} />
          ),
        
       }} />
      <Tabs.Screen name="cal_calculator/index" options={{ title: 'Calculator',
        tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'calculator' : 'calculator-outline'} color={color} size={24} />
          ),
       }} />
    </Tabs>
  );
}
