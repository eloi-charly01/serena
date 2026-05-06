import { discoverItems } from "@/Constants/data";
import { styles } from "@/Constants/global";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Discover() {
  return (
    <View style={styleSheet.discoverContent}>
      <View>
        <Text style={styleSheet.titleDiscover}>Découvrir</Text>
      </View>
      <View style={styles.flex}>
        {discoverItems.map((item, index) => (
          <View key={index} style={styles.card}>
            <Text style={styleSheet.itemEmojie}>{item.emojie}</Text>
            <Text style={styleSheet.itemTitle}>{item.title}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
const styleSheet = StyleSheet.create({
  discoverContent: {
    backgroundColor: "#fff",
    paddingTop: 20,
    paddingBottom: 50,
    paddingHorizontal: 20,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    borderColor: "#BAD0D7",
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
  },
  titleDiscover: {
    fontSize: 20,
    fontWeight: "600",
    marginVertical: 10,
  },
  itemEmojie: {
    fontSize: 24,
    marginBottom: 5,
    textAlign: "center",
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
  },
});
