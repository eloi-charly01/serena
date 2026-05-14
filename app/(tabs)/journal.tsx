import Navbar from "@/components/Navbar";
import { styles } from "@/Constants/global";
import { trackEvent } from "@/features/analytics/service";
import {
    getJournalEntries,
    JournalEntry,
    saveJournalEntry,
} from "@/services/db";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import {
    SafeAreaView,
    useSafeAreaInsets,
} from "react-native-safe-area-context";

export default function Journal() {
  const [text, setText] = useState("");
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const loadEntries = async () => {
      const nextEntries = await getJournalEntries();
      setEntries(nextEntries);
    };

    void loadEntries();
  }, []);

  const handleSave = async () => {
    const content = text.trim();

    if (!content) {
      setFeedback("Ajoutez quelques mots avant d'enregistrer.");
      return;
    }

    setIsSaving(true);
    setFeedback(null);

    try {
      const newEntry = await saveJournalEntry(content);
      setEntries((currentEntries) =>
        [newEntry, ...currentEntries].slice(0, 10),
      );
      setText("");
      setFeedback("Votre entree a ete enregistree.");
      void trackEvent({
        eventName: "journal_created",
        feature: "journal",
        entityId: String(newEntry.id ?? newEntry.createdAt),
        payload: {
          contentLength: content.length,
        },
      });
    } catch {
      setFeedback("L'enregistrement a echoue. Reessayez.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, paddingBottom: insets.bottom - 40 }}>
      <Navbar />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.p20}>
          <View style={styles.pt10}>
            <Text style={styles.titlePage}>Mon journal</Text>
          </View>

          <View style={styles.pv10}>
            <Text style={{ fontSize: 18, fontWeight: "500" }}>
              {new Intl.DateTimeFormat("fr-FR", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              }).format(new Date())}
            </Text>
          </View>

          <View style={styles.pv20}>
            <View style={styleSheet.inputContainer}>
              <TextInput
                value={text}
                onChangeText={setText}
                placeholder="Partager vos pensées et émotions. Qu'est-ce qui vous préoccupe aujourd'hui ?"
                multiline={true}
                numberOfLines={6}
                textAlignVertical="top"
                style={styleSheet.textArea}
              />
              <TouchableOpacity style={styleSheet.micIcon}>
                <Ionicons name="mic" size={32} color="gray" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styleSheet.contentJournal}>
            <Text style={{ fontSize: 18 }}>Je suis reconnaissant pour ...</Text>
            <Text style={{ fontSize: 16, color: "gray" }}>
              Je suis heureux et content de ...
            </Text>
          </View>

          {feedback ? (
            <Text style={styleSheet.feedback}>{feedback}</Text>
          ) : null}

          <View style={styleSheet.historySection}>
            <Text style={styleSheet.historyTitle}>Historique recent</Text>

            {entries.length ? (
              entries.map((entry) => (
                <View
                  key={entry.id ?? entry.createdAt}
                  style={styleSheet.entryCard}
                >
                  <Text style={styleSheet.entryDate}>
                    {new Intl.DateTimeFormat("fr-FR", {
                      day: "2-digit",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    }).format(new Date(entry.createdAt))}
                  </Text>
                  <Text style={styleSheet.entryContent}>{entry.content}</Text>
                </View>
              ))
            ) : (
              <Text style={styleSheet.emptyState}>
                Aucune entree enregistree pour le moment.
              </Text>
            )}
          </View>
        </ScrollView>

        <View style={{ paddingHorizontal: 20, paddingVertical: 10 }}>
          <TouchableOpacity
            onPress={() => void handleSave()}
            disabled={isSaving}
          >
            <Text style={styles.buttonAction}>
              {isSaving ? "Enregistrement..." : "Enregistrer"}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styleSheet = StyleSheet.create({
  textArea: {
    backgroundColor: "#fff",
    padding: 10,
    paddingRight: 40,
    borderColor: "#BAD0D7",
    borderRadius: 12,
    borderWidth: 2,
    height: 150,
    fontSize: 20,
  },
  contentJournal: {
    flexDirection: "column",
    gap: 2,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  micIcon: {
    position: "absolute",
    right: 10,
    bottom: 10,
  },
  inputContainer: {
    position: "relative",
  },
  historySection: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  historyTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  entryCard: {
    backgroundColor: "#fff",
    borderColor: "#BAD0D7",
    borderWidth: 1,
    borderRadius: 14,
    padding: 14,
    gap: 8,
  },
  entryDate: {
    color: "#5d6d74",
    fontSize: 13,
    fontWeight: "600",
  },
  entryContent: {
    color: "#20343b",
    fontSize: 15,
    lineHeight: 22,
  },
  emptyState: {
    color: "#687b82",
    fontSize: 15,
  },
  feedback: {
    paddingHorizontal: 20,
    color: "#2b7060",
    fontSize: 14,
    fontWeight: "500",
  },
});
