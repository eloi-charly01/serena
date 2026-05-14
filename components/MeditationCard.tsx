import { useMeditationPlayerStore } from "@/features/meditation/playerStore";
import { Session } from "@/types/MedtiationType";
import { Ionicons } from "@expo/vector-icons";
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function MeditationCard({ session }: { session: Session }) {
  const currentTrackTitle = useMeditationPlayerStore(
    (state) => state.currentTrackTitle,
  );
  const isPlaying = useMeditationPlayerStore((state) => state.isPlaying);
  const isLoading = useMeditationPlayerStore((state) => state.isLoading);
  const togglePlayback = useMeditationPlayerStore(
    (state) => state.togglePlayback,
  );

  const isCurrentTrack = currentTrackTitle === session.title;
  const showLoading = isCurrentTrack && isLoading;
  const iconName = isCurrentTrack && isPlaying ? "pause" : "play";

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
              <Text style={styleSheet.itemTime}>{session.time}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styleSheet.buttonPlay,
              !session.streamUrl && styleSheet.buttonPlayDisabled,
            ]}
            onPress={() => {
              void togglePlayback(session);
            }}
            disabled={!session.streamUrl || isLoading}
          >
            {showLoading ? (
              <ActivityIndicator size="small" color="#2b7060ee" />
            ) : (
              <Ionicons name={iconName} size={20} color="#2b7060ee" />
            )}
          </TouchableOpacity>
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
    minWidth: 42,
    minHeight: 42,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPlayDisabled: {
    opacity: 0.5,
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
