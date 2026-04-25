import Navbar from "@/components/Navbar";
import { discoverItems } from "@/Constants/data";
import { styles } from "@/Constants/global";
import { ScrollView, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Navbar />

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View>
          <Text>Prioriser votre santé mental avec Serena App</Text>
        </View>
        <View style={styles.headTitlePage}>
          <Text>Comment vous sentez-vous aujourd'hui ? </Text>
        </View>
        <View>
          <Text>Triste | Neutre | Bien | Heureux | Inspirée</Text>
        </View>
        <View>
          <View>
            <Text>Découvrirr</Text>
          </View>
          <View>
            {discoverItems.map((item, index) => (
              <View key={index}>
                <View>
                  <Text>{item.title}</Text>
                </View>
                <View>
                  <Text>{item.description}</Text>
                </View>
                <View>
                  <Text>{item.emojie}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
        <View style={styles.content}>
          <Text style={styles.title}>Page Home page</Text>
        </View>
      </ScrollView>
    </View>
  );
}
