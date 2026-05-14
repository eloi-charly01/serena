import { trackEvent } from "@/features/analytics/service";
import { Session } from "@/types/MedtiationType";
import { Audio, AVPlaybackStatus } from "expo-av";
import { create } from "zustand";

type MeditationPlayerState = {
  currentTrackTitle: string | null;
  isPlaying: boolean;
  isLoading: boolean;
  error: string | null;
  sound: Audio.Sound | null;
  togglePlayback: (session: Session) => Promise<void>;
  stopPlayback: () => Promise<void>;
};

const configureAudioMode = async () => {
  await Audio.setAudioModeAsync({
    allowsRecordingIOS: false,
    playsInSilentModeIOS: true,
    shouldDuckAndroid: true,
    playThroughEarpieceAndroid: false,
    staysActiveInBackground: false,
  });
};

const formatPlaybackError = (error: unknown) => {
  if (error instanceof Error) {
    return error.message;
  }

  return "La lecture audio a echoue.";
};

export const useMeditationPlayerStore = create<MeditationPlayerState>(
  (set, get) => ({
    currentTrackTitle: null,
    isPlaying: false,
    isLoading: false,
    error: null,
    sound: null,

    togglePlayback: async (session) => {
      const activeSound = get().sound;

      if (!session.streamUrl) {
        set({
          error: "Aucune piste audio n'est disponible pour cette meditation.",
          isLoading: false,
        });
        return;
      }

      set({ isLoading: true, error: null });

      try {
        if (get().currentTrackTitle === session.title && activeSound) {
          if (get().isPlaying) {
            await activeSound.pauseAsync();
            set({ isPlaying: false, isLoading: false });
            void trackEvent({
              eventName: "meditation_paused",
              feature: "meditation",
              entityId: session.title,
            });
            return;
          }

          await activeSound.playAsync();
          set({ isPlaying: true, isLoading: false });
          void trackEvent({
            eventName: "meditation_resumed",
            feature: "meditation",
            entityId: session.title,
          });
          return;
        }

        if (activeSound) {
          await activeSound.unloadAsync();
        }

        await configureAudioMode();

        const { sound, status } = await Audio.Sound.createAsync(
          { uri: session.streamUrl },
          { shouldPlay: true },
        );

        sound.setOnPlaybackStatusUpdate((playbackStatus: AVPlaybackStatus) => {
          if (!playbackStatus.isLoaded) {
            if (playbackStatus.error) {
              set({
                error: playbackStatus.error,
                isLoading: false,
                isPlaying: false,
                sound: null,
              });
            }
            return;
          }

          if (playbackStatus.didJustFinish) {
            void trackEvent({
              eventName: "meditation_completed",
              feature: "meditation",
              entityId: session.title,
            });
            void sound.unloadAsync();
            set({
              currentTrackTitle: null,
              isPlaying: false,
              isLoading: false,
              sound: null,
            });
            return;
          }

          set({
            currentTrackTitle: session.title,
            isPlaying: playbackStatus.isPlaying,
            isLoading: false,
            sound,
          });
        });

        set({
          currentTrackTitle: session.title,
          isPlaying: status.isLoaded ? status.isPlaying : false,
          isLoading: false,
          sound,
        });
        void trackEvent({
          eventName: "meditation_started",
          feature: "meditation",
          entityId: session.title,
          payload: {
            title: session.title,
            durationLabel: session.time,
          },
        });
      } catch (error) {
        set({
          currentTrackTitle: null,
          isPlaying: false,
          isLoading: false,
          sound: null,
          error: formatPlaybackError(error),
        });
      }
    },

    stopPlayback: async () => {
      const activeSound = get().sound;

      if (activeSound) {
        await activeSound.unloadAsync();
      }

      set({
        currentTrackTitle: null,
        isPlaying: false,
        isLoading: false,
        sound: null,
        error: null,
      });
    },
  }),
);
