import { Session } from "@/types/MedtiationType";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function MeditationCard({ session }: { session: Session }) {
  return (
    <View style={styleSheet.cardMeditationSession}>
      <View style={{ flex: 4 }}>
        <Ionicons name={session.icon} size={50} color="#333" />
      </View>
      <View style={{ flex: 6 }}>
        <Text style={styleSheet.itemMeditTitle}>{session.title}</Text>
        <View style={styleSheet.cardbloc2}>
          <View style={styleSheet.cardMedia}>
            <Ionicons name="time" size={16} color="#666" />
            <View>
              <Text style={styleSheet.itemTime}>{session.time} d</Text>
            </View>
          </View>
          <View style={styleSheet.buttonPlay}>
            <TouchableOpacity>
              <Text>
                <Ionicons name="play" size={20} color="#2b7060ee" />
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styleSheet = StyleSheet.create({
  cardMeditationSession: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 15,
  },
  cardbloc2: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 30,
  },
  buttonPlay: {
    padding: 10,
    backgroundColor: "#eee",
    borderRadius: 30,
  },
  itemTime: {
    fontSize: 16,
    color: "#666",
  },
  cardMedia: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  itemMeditTitle: {
    fontSize: 20,
    fontWeight: "500",
  },
});
