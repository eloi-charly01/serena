import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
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

  headTitlePage: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 10,
  },
  paragraph: {
    fontSize: 14,
  },
  titleBold: {
    marginVertical: 10,
    fontSize: 20,
    fontWeight: "500",
  },
  p20: {
    padding: 20,
  },
  p10: {
    padding: 10,
  },

  pv20: {
    paddingVertical: 20,
  },
  pv10: {
    paddingVertical: 10,
  },
  pt10: {
    paddingTop: 10,
  },
  pt20: {
    paddingTop: 20,
  },
  // Discover styles
  flex: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#eeeeeede",
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    width: "48%",
  },

  // Mediter section
  titlePage: {
    fontSize: 25,
    fontWeight: "600",
  },
  buttonAction: {
    paddingVertical: 15,
    paddingHorizontal: 30,
    backgroundColor: "#2b7060ee",
    borderRadius: 30,
    fontWeight: "500",
    fontSize: 18,
    color: "#fff",
    textAlign: "center",
  },
  itemMeditation: {
    fontSize: 90,
    marginBottom: 10,
    textAlign: "center",
  },
  textArea: {
    backgroundColor: "#fff",
    padding: 10,
    borderColor: "#BAD0D7",
    borderRadius: 12,
    borderWidth: 2,
    height: 150,
    fontSize: 20,
  },
});
