import { styles } from "@/Constants/global";
import { Session } from "@/types/MedtiationType";
import { Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const MeditationCard = ({ session }: { session: Session }) => {
  return (
    <View style={styles.cardMeditationSession}>
      <View style={{ flex: 4 }}>
        <Icon name={session.icon} size={100} color="#333" />
      </View>
      <View style={{ flex: 6 }}>
        <Text style={styles.itemMeditTitle}>{session.title}</Text>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: 30,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 5,
            }}
          >
            <Icon name="time" size={16} color="#666" />
            <View>
              <Text style={styles.itemTime}>{session.time}</Text>
            </View>
          </View>
          <View
            style={{
              padding: 10,
              backgroundColor: "#eee",
              borderRadius: 30,
            }}
          >
            <TouchableOpacity>
              <Text>
                <Icon name="play" size={20} color="#2b7060ee" />
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default MeditationCard;
