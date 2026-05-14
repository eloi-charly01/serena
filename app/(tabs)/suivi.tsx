import {
    ComparisonBarChart,
    LineChartCard,
    PieChartCard,
} from "@/components/analytics/Charts";
import Navbar from "@/components/Navbar";
import { styles } from "@/Constants/global";
import {
    AnalyticsDashboard,
    AnalyticsPeriod,
    getAnalyticsDashboard,
} from "@/features/analytics/service";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Suivi() {
  const [activeFilter, setActiveFilter] = useState<AnalyticsPeriod>("week");
  const [dashboard, setDashboard] = useState<AnalyticsDashboard | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const nextDashboard = await getAnalyticsDashboard(activeFilter);
      setDashboard(nextDashboard);
    } catch {
      setError("Impossible de charger les statistiques.");
    } finally {
      setIsLoading(false);
    }
  }, [activeFilter]);

  useFocusEffect(
    useCallback(() => {
      void loadDashboard();
    }, [loadDashboard]),
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Navbar />
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.p10}>
          <Text style={styles.titlePage}>Suivi</Text>
          <View style={styleFollow.contentFilter}>
            <TouchableOpacity onPress={() => setActiveFilter("week")}>
              <Text
                style={[
                  styleFollow.text,
                  activeFilter === "week" && { backgroundColor: "#fff" },
                ]}
              >
                Semaine
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setActiveFilter("month")}>
              <Text
                style={[
                  styleFollow.text,
                  activeFilter === "month" && { backgroundColor: "#fff" },
                ]}
              >
                Mois
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {isLoading ? (
          <View style={styleFollow.centeredState}>
            <ActivityIndicator size="large" color="#2b7060" />
          </View>
        ) : error ? (
          <View style={styleFollow.centeredState}>
            <Text style={styleFollow.errorText}>{error}</Text>
          </View>
        ) : dashboard ? (
          <View style={styleFollow.dashboardContent}>
            <View style={styleFollow.metricsRow}>
              <View style={styleFollow.metricCard}>
                <Text style={styleFollow.metricValue}>
                  {dashboard.summary.minutesSpent}
                </Text>
                <Text style={styleFollow.metricLabel}>minutes passees</Text>
              </View>
              <View style={styleFollow.metricCard}>
                <Text style={styleFollow.metricValue}>
                  {dashboard.summary.meditationCount}
                </Text>
                <Text style={styleFollow.metricLabel}>meditations lancees</Text>
              </View>
              <View style={styleFollow.metricCard}>
                <Text style={styleFollow.metricValue}>
                  {dashboard.summary.journalCount}
                </Text>
                <Text style={styleFollow.metricLabel}>journaux crees</Text>
              </View>
            </View>

            <LineChartCard data={dashboard.lineData} />
            <ComparisonBarChart data={dashboard.comparisonData} />
            <PieChartCard
              data={
                dashboard.pieData.length
                  ? dashboard.pieData
                  : [{ label: "Aucune donnee", value: 1, color: "#c7d8de" }]
              }
            />
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styleFollow = StyleSheet.create({
  text: {
    fontSize: 16,
    fontWeight: "600",
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  contentFilter: {
    paddingVertical: 5,
    paddingHorizontal: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#ccc",
    borderRadius: 30,
    marginVertical: 20,
  },
  dashboardContent: {
    paddingHorizontal: 10,
    gap: 16,
  },
  metricsRow: {
    flexDirection: "row",
    gap: 10,
  },
  metricCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    gap: 6,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#16333d",
  },
  metricLabel: {
    fontSize: 13,
    color: "#5d6d74",
  },
  centeredState: {
    paddingVertical: 60,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    color: "#9c2f2f",
    fontSize: 15,
  },
});
