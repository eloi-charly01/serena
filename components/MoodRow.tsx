import { moods } from "@/Constants/data";
import { StyleSheet, Text, View } from "react-native";

const MoodRow = () => {
  return (
    <View style={styles.contentRow}>
      {moods.map((mood, index) => (
        <View key={index} style={styles.mood}>
          <Text style={styles.size}>{mood.emojie}</Text>
          <Text style={styles.label}>{mood.label}</Text>
        </View>
      ))}
    </View>
  );
};

export default MoodRow;

const styles = StyleSheet.create({
  contentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
  },
  mood: {
    alignItems: "center",
    padding: 10,
  },
  size: {
    fontSize: 50,
  },
  label: {
    fontSize: 16,
    marginTop: 5,
  },
});
