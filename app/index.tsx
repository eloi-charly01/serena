import Navbar from "@/components/Navbar";
import { styles } from "@/styles/global";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Navbar />

      <View style={styles.content}>
        <Text style={styles.title}>Page Home page</Text>
      </View>
    </View>
  );
}
