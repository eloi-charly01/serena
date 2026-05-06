import Navbar from "@/components/Navbar";
import { styles } from "@/Constants/global";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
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
  const insets = useSafeAreaInsets();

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
        </ScrollView>

        <View style={{ paddingHorizontal: 20, paddingVertical: 10 }}>
          <TouchableOpacity>
            <Text style={styles.buttonAction}>Enregistrer</Text>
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
});
