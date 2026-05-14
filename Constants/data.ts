import { Session } from "@/types/MedtiationType";

export const discoverItems = [
  {
    title: "Méditations Calmes",
    description: "Détendez-vous avec nos méditations guidées.",
    emojie: "🧘‍♂️",
  },
  {
    title: "Journal de gratitudes",
    description: "Exprimez votre gratitude et cultivez la positivité.",
    emojie: "📝",
  },
  {
    title: "Exercices de respiration",
    description:
      "Apprenez des techniques de respiration pour réduire le stress.",
    emojie: " 🌬️ ",
  },
  {
    title: "Sons relaxants",
    description: "Plongez dans une ambiance apaisante avec nos sons relaxants.",
    emojie: "🎵",
  },
  {
    title: "Motivation du jour",
    description:
      "Recevez une dose quotidienne d'inspiration pour votre bien-être mental.",
    emojie: "💡",
  },
  {
    title: "Sommeil profond",
    description:
      "Améliorez votre sommeil avec nos pistes de relaxation nocturne.",
    emojie: "😴",
  },
];

export const moods: { emojie: string; label: string }[] = [
  { emojie: "😔", label: "Triste" },
  { emojie: "😐", label: "Neutre" },
  { emojie: "😄", label: "Bien" },
  { emojie: "😄", label: "Heureux" },
  { emojie: "🤩", label: "Inspiré" },
];

export const meditationSessions: Session[] = [
  {
    title: "Sommeil paisible",
    icon: "moon",
    time: "15 min",
    isActive: true,
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    title: "Gestion du stress",
    icon: "leaf",
    time: "10 min",
    isActive: false,
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    title: "Anxiété Légère",
    icon: "cloud-outline",
    time: "8 min",
    isActive: false,
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
  {
    title: "Auto Hypnose",
    icon: "eye",
    time: "10 min",
    isActive: false,
    streamUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  },
];
