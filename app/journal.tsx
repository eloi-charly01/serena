import Navbar from "@/components/Navbar";
import { styles } from "@/Constants/global";
import { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Journal() {
  const [text, setText] = useState("");
  return (
    <View style={styles.container}>
      <Navbar />
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View>
          <Text>Mon journal</Text>
        </View>
        <View>
          <Text>{new Date().toLocaleDateString("fr-FR")}</Text>
        </View>
        <View>
          {/* Textarea with  placeholder : Partager vos pensées et émotions . Qu'est-ce qui vous préoccupe aujourd'hui ? */}
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Partager vos pensées et émotions. Qu'est-ce qui vous préoccupe aujourd'hui ?"
            multiline={true}
            numberOfLines={6}
            textAlignVertical="top"
            style={{
              backgroundColor: "#fff",
              padding: 15,
              borderRadius: 12,
              height: 150,
              fontSize: 14,
            }}
          />
        </View>
        <View>
          <Text>Je suis reconnaissant pour ...</Text>
          <Text>Je suis heureux de ...</Text>
        </View>
        <View>
          <TouchableOpacity>
            <Text>Enregistrer</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
