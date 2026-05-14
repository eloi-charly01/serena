import Discover from "@/components/Discover";
import MoodRow from "@/components/MoodRow";
import Navbar from "@/components/Navbar";
import { styles } from "@/Constants/global";
import LottieView from "lottie-react-native";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <Navbar navColor="#BAD0D7" showLogo={true} />
      <ScrollView contentContainerStyle={styleSheet.HomeBlockOne}>
        <View style={styles.p20}>
          <View style={{ alignItems: "center", marginBottom: -20 }}>
            <LottieView
              source={{
                uri: "https://assets9.lottiefiles.com/packages/lf20_5njp3v83.json",
              }} // Animation zen/nature
              autoPlay
              loop
            />
          </View>
          <View>
            <Text style={styles.paragraph}>
              Prenez soin de votre santé mentale avec Serena, votre compagnon
              quotidien pour cultiver la sérénité
            </Text>
          </View>
          <View>
            <Text style={styles.titleBold}>
              Comment vous sentez-vous en ce moment ?
            </Text>
          </View>
          <MoodRow />
        </View>
        <Discover />
      </ScrollView>
    </SafeAreaView>
  );
}

const styleSheet = StyleSheet.create({
  HomeBlockOne: {
    backgroundColor: "#BAD0D7",
  },
});
