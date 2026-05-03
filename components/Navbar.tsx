import { styles } from "@/Constants/global";
import { Text, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

export default function Navbar() {
  return (
    <View style={styles.navbar}>
      <View style={styles.IconPerson}>
        <Icon name="person" size={30} color="gray" />
      </View>
      <Text style={styles.logo}>SERENA</Text>
      <View style={styles.navRight}>
        <Icon name="settings" size={30} color="gray" />
      </View>
    </View>
  );
}
