import { discoverItems } from "@/Constants/data";
import { styles } from "@/Constants/global";
import React from "react";
import { Text, View } from "react-native";

const Discover = () => {
  return (
    <View>
      <View>
        <Text style={styles.titleDiscover}>Découvrir</Text>
      </View>
      <View style={styles.flex}>
        {discoverItems.map((item, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.itemEmojie}>{item.emojie}</Text>
            <Text style={styles.itemTitle}>{item.title}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default Discover;
