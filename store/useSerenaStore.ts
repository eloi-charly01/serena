import { create } from "zustand";
import {
    DiscoverItem,
    getDiscoverItems,
    getTodayMood,
    saveMood as saveMoodToDB,
} from "../services/db";

interface SerenaState {
  todayMood: string | null;
  discoverItems: DiscoverItem[];
  setTodayMood: (mood: string) => Promise<void>;
  fetchInitialData: () => Promise<void>;
}

export const useSerenaStore = create<SerenaState>((set) => ({
  todayMood: null,
  discoverItems: [],

  setTodayMood: async (mood: string) => {
    await saveMoodToDB(mood);
    set({ todayMood: mood });
  },

  fetchInitialData: async () => {
    const mood = await getTodayMood();
    const items = await getDiscoverItems();
    set({ todayMood: mood, discoverItems: items });
  },
}));
