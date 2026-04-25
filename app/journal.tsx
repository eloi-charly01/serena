import Navbar from "@/components/Navbar";
import { styles } from "@/styles/global";
import { Text, View } from "react-native";

export default function Journal() {
  return (
    <View style={styles.container}>
      <Navbar />
      <View style={styles.content}>
        <Text style={styles.title}>This is the journal page</Text>
      </View>
    </View>
  );
}
