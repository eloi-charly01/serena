import { styles } from "@/Constants/global";
import { Text, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

interface NavbarProps {
  navColor?: string;
}
export default function Navbar({ navColor }: NavbarProps) {
  return (
    <View style={[styles.navbar, { backgroundColor: navColor }]}>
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
