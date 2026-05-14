import { styles } from "@/Constants/global";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSerenaStore } from "../store/useSerenaStore";

export default function Discover() {
  const discoverItems = useSerenaStore((state) => state.discoverItems);

  return (
    <View style={styleSheet.discoverContent}>
      <View>
        <Text style={styleSheet.titleDiscover}>Découvrir</Text>
      </View>
      <View style={styles.flex}>
        {discoverItems.map((item, index) => (
          <TouchableOpacity
            key={item.id || index}
            style={styles.card}
            onPress={() => router.push(`/discover/${item.id}`)}
          >
            <Text style={styleSheet.itemEmojie}>{item.emoji}</Text>
            <Text style={styleSheet.itemTitle}>{item.title}</Text>
          </TouchableOpacity>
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
