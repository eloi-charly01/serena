import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";

export type Session = {
  title: string;
  icon: ComponentProps<typeof Ionicons>["name"];
  time: string;
  isActive: boolean;
  streamUrl?: string;
};
