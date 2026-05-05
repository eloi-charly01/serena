import { Colors } from "@/Constants/theme";
import { Tabs } from "expo-router";
import { StyleSheet, useColorScheme, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <View style={styles.container}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
          headerShown: false,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Acceuil",
            tabBarIcon: ({ color, size }) => (
              <Icon size={28} name="home-outline" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="mediter"
          options={{
            title: "Méditer",
            tabBarIcon: ({ color, size }) => (
              <Icon size={28} name="paper-plane-outline" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="journal"
          options={{
            title: "Journal",
            tabBarIcon: ({ color, size }) => (
              <Icon size={28} name="book-outline" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="suivi"
          options={{
            title: "Suivi",
            tabBarIcon: ({ color, size }) => (
              <Icon size={28} name="bar-chart-outline" color={color} />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#94d5f3",
  },
});
