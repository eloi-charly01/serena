import Navbar from "@/components/Navbar";
import { styles } from "@/Constants/global";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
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
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Partager vos pensées et émotions. Qu'est-ce qui vous préoccupe aujourd'hui ?"
              multiline={true}
              numberOfLines={6}
              textAlignVertical="top"
              style={styles.textArea}
            />
          </View>

          <View
            style={{
              flexDirection: "column",
              gap: 2,
              paddingHorizontal: 20,
              paddingVertical: 10,
            }}
          >
            <Text style={{ fontSize: 25 }}>Je suis reconnaissant pour ...</Text>
            <Text style={{ fontSize: 20, color: "gray" }}>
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
