import { Tabs } from "expo-router";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: 'red',
      tabBarInactiveTintColor: 'blue',}}>
      <Tabs.Screen
      name="feeds"
      options={{
        title: "Feeds",
        headerShown: false,
        tabBarIcon: () => <MaterialCommunityIcons name="home" size={24} color="black" />
      }}
      
      />
      <Tabs.Screen 
      name="enrol"
      options={{
        title: "Enrol",
        headerShown: true,
        tabBarIcon: () => <MaterialIcons name="add-circle" size={24} color="black" />
      }}
      />
      <Tabs.Screen
      name="students" 
      options={{
        title:"View Students",
        headerShown:true,
        tabBarIcon: () => <Ionicons name="people" size={24} color="black" />
        
      }}
      />
      <Tabs.Screen
      name="settings" 
      options={{
        title:"settings",
        headerShown:true,
        tabBarIcon: () => <MaterialIcons name="settings" size={24} color="black" />
      }}
      />
    </Tabs>
  );
}
