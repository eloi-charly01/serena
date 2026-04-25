import Navbar from "@/components/Navbar";
import { styles } from "@/Constants/global";
import { Text, View } from "react-native";

export default function Suivi() {
  return (
    <View style={styles.container}>
      <Navbar />
      <View style={styles.content}>
        <Text style={styles.title}>This is the suivi page</Text>
      </View>
    </View>
  );
}
