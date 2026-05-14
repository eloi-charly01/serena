import { Stack, useLocalSearchParams } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { getDiscoverLesson } from "../../features/discover/content";
import { useSerenaStore } from "../../store/useSerenaStore";

export default function DiscoverDetail() {
  const { id } = useLocalSearchParams();
  const discoverItems = useSerenaStore((state) => state.discoverItems);

  const item = discoverItems.find((i) => i.id?.toString() === id);
  const lesson = getDiscoverLesson(item);

  if (!item) {
    return (
      <View style={styles.container}>
        <Text>Chargement...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Stack.Screen options={{ title: item.title, headerShown: true }} />
      <View style={styles.content}>
        <Text style={styles.emoji}>{item.emoji}</Text>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>
          {lesson?.summary ?? item.description}
        </Text>

        {lesson ? (
          <View style={styles.lessonContent}>
            <View style={styles.metaPill}>
              <Text style={styles.metaPillText}>
                {lesson.estimatedReadMinutes} min de lecture
              </Text>
            </View>

            {lesson.sections.map((section) => (
              <View key={section.id} style={styles.sectionCard}>
                <Text style={styles.sectionTitle}>{section.title}</Text>
                <Text style={styles.sectionBody}>{section.body}</Text>

                {section.bullets?.length ? (
                  <View style={styles.bulletList}>
                    {section.bullets.map((bullet) => (
                      <View key={bullet} style={styles.bulletRow}>
                        <Text style={styles.bulletDot}>•</Text>
                        <Text style={styles.bulletText}>{bullet}</Text>
                      </View>
                    ))}
                  </View>
                ) : null}
              </View>
            ))}
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    padding: 30,
  },
  emoji: {
    fontSize: 80,
    marginBottom: 20,
    textAlign: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  description: {
    fontSize: 18,
    lineHeight: 26,
    color: "#444",
    textAlign: "center",
    marginBottom: 24,
  },
  lessonContent: {
    gap: 16,
  },
  metaPill: {
    alignSelf: "center",
    backgroundColor: "#e8f4f7",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  metaPillText: {
    color: "#2b7060",
    fontSize: 14,
    fontWeight: "600",
  },
  sectionCard: {
    backgroundColor: "#f9fbfc",
    borderWidth: 1,
    borderColor: "#d7e8ed",
    borderRadius: 18,
    padding: 18,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#16333d",
  },
  sectionBody: {
    fontSize: 16,
    lineHeight: 24,
    color: "#38525a",
  },
  bulletList: {
    gap: 8,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  bulletDot: {
    width: 18,
    fontSize: 18,
    lineHeight: 24,
    color: "#2b7060",
  },
  bulletText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 24,
    color: "#38525a",
  },
});
