import { styles } from "@/Constants/global";
import { Text, View } from "react-native";

export default function Navbar() {
  return (
    <View style={styles.navbar}>
      <Text style={styles.logo}>SERENA</Text>
      <View style={styles.navRight}>
        <Text style={styles.link}>Settings</Text>
      </View>
    </View>
  );
}
