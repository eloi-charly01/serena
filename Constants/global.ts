import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  navbar: {
    height: 100,
    paddingHorizontal: 35,
    paddingTop: 35,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    color: "#065210",
    fontSize: 25,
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

  headTitlePage: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 10,
  },

  IconPerson: {
    backgroundColor: "#eaedee",
    padding: 5,
    borderRadius: 50,
  },
  paragraph: {
    fontSize: 20,
  },
  titleBold: {
    marginVertical: 20,
    fontSize: 48,
    fontWeight: "500",
  },

  HomeBlockOne: {
    backgroundColor: "#BAD0D7",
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
  discoverContent: {
    backgroundColor: "#fff",
    paddingTop: 20,
    paddingBottom: 50,
    paddingHorizontal: 20,
    borderRadius: 50,
    borderColor: "#BAD0D7",
    borderWidth: 1,
  },

  // Discover styles
  titleDiscover: {
    fontSize: 30,
    fontWeight: "600",
    marginVertical: 20,
  },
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
  itemEmojie: {
    fontSize: 44,
    marginBottom: 10,
    textAlign: "center",
  },
  itemTitle: {
    fontSize: 26,
    fontWeight: "500",
  },

  // Mediter section
  titlePage: {
    fontSize: 38,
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
  cardMeditationSession: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 15,
  },
  itemMeditation: {
    fontSize: 90,
    marginBottom: 10,
    textAlign: "center",
  },
  itemMeditTitle: {
    fontSize: 30,
    fontWeight: "500",
  },
  itemTime: {
    fontSize: 16,
    color: "#666",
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
