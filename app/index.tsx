import { StyleSheet, Text, View } from "react-native";

function Navbar() {
  return (
    <View style={styles.navbar}>
      <Text style={styles.logo}>SERENA</Text>
      <View style={styles.navRight}>
        <Text style={styles.link}>Profile</Text>
      </View>
    </View>
  );
}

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#94d5f3",
  },

  navbar: {
    height: 100,
    paddingHorizontal: 35,
    paddingTop: 35,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#94d5f3",
  },

  logo: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  navRight: {
    flexDirection: "row",
    gap: 15,
  },

  link: {
    color: "#cbd5e1",
    fontSize: 14,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 16,
    color: "#111",
  },
});
