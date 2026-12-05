import type { LabelColor } from "../types/user-label.types";

export const userLabelColors: {
  id: LabelColor;
  label: string;
  className: string;
  previewClassName: string;
}[] = [
  {
    id: "blue",
    label: "Niebieski",
    className:
      "border-blue-500/20 bg-blue-500/10 text-blue-500 dark:text-blue-400",
    previewClassName: "bg-blue-500",
  },
  {
    id: "red",
    label: "Czerwony",
    className: "border-red-500/20 bg-red-500/10 text-red-500 dark:text-red-400",
    previewClassName: "bg-red-500",
  },
  {
    id: "violet",
    label: "Fioletowy",
    className:
      "border-violet-500/20 bg-violet-500/10 text-violet-500 dark:text-violet-400",
    previewClassName: "bg-violet-500",
  },
  {
    id: "emerald",
    label: "Zielony",
    className:
      "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    previewClassName: "bg-emerald-500",
  },
  {
    id: "amber",
    label: "Bursztynowy",
    className:
      "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400",
    previewClassName: "bg-amber-500",
  },
  {
    id: "cyan",
    label: "Turkusowy",
    className:
      "border-cyan-500/20 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    previewClassName: "bg-cyan-500",
  },
  {
    id: "pink",
    label: "Różowy",
    className:
      "border-pink-500/20 bg-pink-500/10 text-pink-500 dark:text-pink-400",
    previewClassName: "bg-pink-500",
  },
  {
    id: "orange",
    label: "Pomarańczowy",
    className:
      "border-orange-500/20 bg-orange-500/10 text-orange-500 dark:text-orange-400",
    previewClassName: "bg-orange-500",
  },
  {
    id: "indigo",
    label: "Indygo",
    className:
      "border-indigo-500/20 bg-indigo-500/10 text-indigo-500 dark:text-indigo-400",
    previewClassName: "bg-indigo-500",
  },
  {
    id: "lime",
    label: "Limonkowy",
    className:
      "border-lime-500/20 bg-lime-500/10 text-lime-600 dark:text-lime-400",
    previewClassName: "bg-lime-500",
  },
  {
    id: "fuchsia",
    label: "Fuksja",
    className:
      "border-fuchsia-500/20 bg-fuchsia-500/10 text-fuchsia-500 dark:text-fuchsia-400",
    previewClassName: "bg-fuchsia-500",
  },
  {
    id: "teal",
    label: "Morski",
    className:
      "border-teal-500/20 bg-teal-500/10 text-teal-600 dark:text-teal-400",
    previewClassName: "bg-teal-500",
  },
];

export const getUserLabelColor = (color: LabelColor) =>
  userLabelColors.find((option) => option.id === color) ?? userLabelColors[0];
