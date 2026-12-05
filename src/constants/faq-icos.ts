import {
  AppWindow,
  AtSign,
  BookCopy,
  BookMarked,
  BookOpen,
  Calculator,
  CalendarDays,
  ChartNoAxesCombined,
  ClipboardList,
  FileQuestion,
  GraduationCap,
  Library,
  Lightbulb,
  Monitor,
  NotebookPen,
  Presentation,
  School,
  Smartphone,
  SquareLibrary,
  TableProperties,
} from "lucide-react";

export const faqIconOptions = [
  { name: "AtSign", icon: AtSign },
  { name: "NotebookPen", icon: NotebookPen },
  { name: "BookOpen", icon: BookOpen },
  { name: "BookMarked", icon: BookMarked },
  { name: "Library", icon: Library },
  { name: "SquareLibrary", icon: SquareLibrary },
  { name: "Lightbulb", icon: Lightbulb },
  { name: "FileQuestion", icon: FileQuestion },
  { name: "GraduationCap", icon: GraduationCap },
  { name: "School", icon: School },
  { name: "Calculator", icon: Calculator },
  { name: "CalendarDays", icon: CalendarDays },
  { name: "ClipboardList", icon: ClipboardList },
  { name: "TableProperties", icon: TableProperties },
  { name: "ChartNoAxesCombined", icon: ChartNoAxesCombined },
  { name: "Monitor", icon: Monitor },
  { name: "Smartphone", icon: Smartphone },
  { name: "AppWindow", icon: AppWindow },
  { name: "Presentation", icon: Presentation },
  { name: "BookCopy", icon: BookCopy },
] as const;

export type FaqIconKey = (typeof faqIconOptions)[number]["name"];

export const faqIconMap = Object.fromEntries(
  faqIconOptions.map(({ name, icon }) => [name, icon]),
) as Record<FaqIconKey, (typeof faqIconOptions)[number]["icon"]>;
