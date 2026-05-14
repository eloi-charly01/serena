import { Stack } from "expo-router";
import { useEffect } from "react";
import { AppState, AppStateStatus } from "react-native";
import { discoverItems } from "../Constants/data";
import { endAppSession, startAppSession } from "../features/analytics/service";
import { initDatabase, seedDiscoverItems } from "../services/db";
import { useSerenaStore } from "../store/useSerenaStore";

export default function RootLayout() {
  const fetchInitialData = useSerenaStore((state) => state.fetchInitialData);

  useEffect(() => {
    let appState = AppState.currentState;
    let appStateSubscription: { remove: () => void } | null = null;

    const handleAppStateChange = (nextAppState: AppStateStatus) => {
      const isLeavingApp =
        appState === "active" && /inactive|background/.test(nextAppState);
      const isReturningToApp =
        /inactive|background/.test(appState) && nextAppState === "active";

      appState = nextAppState;

      if (isLeavingApp) {
        void endAppSession();
      }

      if (isReturningToApp) {
        void startAppSession();
      }
    };

    const setup = async () => {
      await initDatabase();
      await seedDiscoverItems(
        discoverItems.map((item) => ({
          title: item.title,
          description: item.description,
          emoji: item.emojie.trim(),
        })),
      );
      await fetchInitialData();
      await startAppSession();
      appStateSubscription = AppState.addEventListener(
        "change",
        handleAppStateChange,
      );
    };

    void setup();

    return () => {
      appStateSubscription?.remove();
      void endAppSession();
    };
  }, [fetchInitialData]);

  return <Stack screenOptions={{ headerShown: false }} />;
}
