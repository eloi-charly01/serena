import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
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
  container: {
    flex: 1,
    backgroundColor: "#94d5f3",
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

  headTitlePage: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 10,
  },
});
