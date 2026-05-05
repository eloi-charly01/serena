import Discover from "@/components/Discover";
import MoodRow from "@/components/MoodRow";
import Navbar from "@/components/Navbar";
import { styles } from "@/Constants/global";
import { ScrollView, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.HomeBlockOne}>
      <Navbar navColor="#BAD0D7" />
      <ScrollView contentContainerStyle={{ paddingBottom: 60 }}>
        <View style={styles.p20}>
          <View>
            <Text style={styles.paragraph}>
              Prenez soin de votre santé mentale avec Serena, votre compagnon
              quotidien pour cultiver la sérénité
            </Text>
          </View>
          <View>
            <Text style={styles.titleBold}>
              Comment vous sentez-vous aujourd'hui ?
            </Text>
          </View>
          <MoodRow />
        </View>
        <View style={styles.discoverContent}>
          <Discover />
        </View>
      </ScrollView>
    </View>
  );
}
