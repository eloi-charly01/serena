import Navbar from "@/components/Navbar";
import { styles } from "@/Constants/global";
import { Text, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

export default function Suivi() {
  return (
    <View>
      <Navbar />
      <View style={styles.content}>
        <Text style={styles.title}>This is the suivi page</Text>
        <Text>
          <Icon name="home" size={30} color="blue" />
        </Text>
      </View>
    </View>
  );
}
