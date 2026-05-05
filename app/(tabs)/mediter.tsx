import MeditationCard from "@/components/MeditationCard";
import Navbar from "@/components/Navbar";
import { meditationSessions } from "@/Constants/data";
import { styles } from "@/Constants/global";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Mediter() {
  return (
    <SafeAreaView>
      <Navbar />
      <ScrollView>
        <View style={styles.p20}>
          <View
            style={{
              ...styles.flex,
              paddingBottom: 20,
              alignItems: "center",
            }}
          >
            <Text style={styles.titlePage}>Méditer</Text>
            <TouchableOpacity>
              <Text style={styles.buttonAction}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          <View style={{ flexDirection: "column", gap: 10 }}>
            {meditationSessions.map((session, index) => (
              <MeditationCard session={session} key={index} />
            ))}
          </View>
          <View style={styles.p10}>
            <TouchableOpacity>
              <Text style={styles.buttonAction}>Commencer une session</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
