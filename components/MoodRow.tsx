import { moods } from "@/Constants/data";
import React, { useRef } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSerenaStore } from "../store/useSerenaStore";

const MoodItem = ({
  mood,
  isSelected,
  onSelect,
}: {
  mood: any;
  isSelected: boolean;
  onSelect: () => void;
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    // Effet "Pop" style Facebook avec Animated native
    Animated.sequence([
      Animated.spring(scale, {
        toValue: 1.4,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
    onSelect();
  };

  const animatedStyle = {
    transform: [{ scale }],
  };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={handlePress}
      style={[styles.mood, isSelected && styles.selectedBg]}
    >
      <Animated.View style={animatedStyle}>
        <Text style={styles.size}>{mood.emojie}</Text>
      </Animated.View>
      <Text style={[styles.label, isSelected && styles.selectedLabel]}>
        {mood.label}
      </Text>
    </TouchableOpacity>
  );
};

const MoodRow = () => {
  const { todayMood, setTodayMood } = useSerenaStore();

  return (
    <View style={styles.contentRow}>
      {moods.map((mood, index) => (
        <MoodItem
          key={index}
          mood={mood}
          isSelected={todayMood === mood.label}
          onSelect={() => setTodayMood(mood.label)}
        />
      ))}
    </View>
  );
};

export default MoodRow;

const styles = StyleSheet.create({
  contentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
  },
  mood: {
    alignItems: "center",
    padding: 10,
    borderRadius: 15,
  },
  selectedBg: {
    backgroundColor: "#E3F2FD",
  },
  size: {
    fontSize: 30,
  },
  label: {
    fontSize: 14,
    color: "#666",
  },
  selectedLabel: {
    color: "#007AFF",
    fontWeight: "bold",
  },
});
