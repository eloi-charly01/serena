import Navbar from "@/components/Navbar";
import { styles } from "@/Constants/global";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Suivi() {
  const [activeFilter, setActiveFilter] = useState<string>("week");

  return (
    <SafeAreaView>
      <Navbar />
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.p10}>
          <Text style={styles.titlePage}>Suivi</Text>
          <View style={styleFollow.contentFilter}>
            <TouchableOpacity onPress={() => setActiveFilter("week")}>
              <Text
                style={[
                  styleFollow.text,
                  activeFilter === "week" && { backgroundColor: "#fff" },
                ]}
              >
                Semaine
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setActiveFilter("month")}>
              <Text
                style={[
                  styleFollow.text,
                  activeFilter === "month" && { backgroundColor: "#fff" },
                ]}
              >
                Mois
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View>
          <Text>Test</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styleFollow = StyleSheet.create({
  text: {
    fontSize: 16,
    fontWeight: "600",
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  contentFilter: {
    paddingVertical: 5,
    paddingHorizontal: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#ccc",
    borderRadius: 30,
    marginVertical: 20,
  },
});
