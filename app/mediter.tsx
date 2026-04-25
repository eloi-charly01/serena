import Navbar from "@/components/Navbar";
import { styles } from "@/Constants/global";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const meditationSessions = [
  {
    title: "Méditation de pleine conscience",
    emojie: "🧘‍♀️",
    time: "10 min",
    isActive: true,
  },
  {
    title: "Méditation de gratitude",
    emojie: "🙏",
    time: "10 min",
    isActive: false,
  },
  {
    title: "Méditation de respiration profonde",
    emojie: "🌬️",
    time: "10 min",
    isActive: false,
  },
  {
    title: "Méditation de visualisation",
    emojie: "🌄",
    time: "10 min",
    isActive: false,
  },
];

export default function Mediter() {
  return (
    <View style={styles.container}>
      <Navbar />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View>
          <Text>Méditer</Text>
          <Text>Voir tout</Text>
        </View>
        <View>
          <Text>{new Date().toLocaleDateString("fr-FR")}</Text>
        </View>
        <View>
          {meditationSessions.map((session, index) => (
            <View
              key={index}
              style={{
                backgroundColor: session.isActive ? "#d67676" : "#fff",
                padding: 15,
                borderRadius: 12,
                marginBottom: 10,
              }}
            >
              <Text>{session.emojie}</Text>
              <Text>{session.title}</Text>
              <Text>{session.time}</Text>
            </View>
          ))}
        </View>
        <View>
          <TouchableOpacity>
            <Text>Commencer une session</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
