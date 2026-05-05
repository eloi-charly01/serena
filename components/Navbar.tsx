import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

interface NavbarProps {
  navColor?: string;
  showLogo?: boolean;
}
export default function Navbar({ navColor, showLogo = false }: NavbarProps) {
  return (
    <View style={[styleSheet.navbar, { backgroundColor: navColor }]}>
      <View style={styleSheet.IconPerson}>
        <Ionicons name="person" size={24} color="gray" />
      </View>
      {showLogo && <Text style={styleSheet.logo}>SERENA</Text>}
      <View style={styleSheet.navRight}>
        <Ionicons name="settings" size={24} color="gray" />
      </View>
    </View>
  );
}

const styleSheet = StyleSheet.create({
  logo: {
    color: "#065210",
    fontSize: 18,
    fontWeight: "bold",
  },
  IconPerson: {
    backgroundColor: "#eaedee",
    padding: 5,
    borderRadius: 50,
  },
  navbar: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  navRight: {
    flexDirection: "row",
    gap: 15,
  },
});
