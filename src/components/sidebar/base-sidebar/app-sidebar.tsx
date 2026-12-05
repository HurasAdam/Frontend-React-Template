import { NavMain } from "@/components/sidebar/base-sidebar/nav-main";
import { NavProjects } from "@/components/sidebar/base-sidebar/nav-projects";
import { NavUser } from "@/components/sidebar/base-sidebar/nav-user";
import { TeamSwitcher } from "@/components/sidebar/base-sidebar/team-switcher";
import { NavOthers } from "@/components/ui/nav-others";
import * as React from "react";
import { Link as RouterLink } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

import {
  AudioLinesIcon,
  BookSearch,
  CalendarClock,
  ChartNoAxesCombined,
  CircleQuestionMark,
  FilePlus,
  Heart,
  House,
  Layers2,
  Library,
  Link,
  MailQuestionMark,
  Network,
  Newspaper,
  NotebookTabs,
  NotepadText,
  Origami,
  PieChartIcon,
  Plus,
  School,
  Settings,
  Smile,
  TerminalIcon,
} from "lucide-react";

import type { AuthUserData } from "../../../services/auth/auth.types";
import { NavReview } from "./nav-review";

// --- DATA ---

const data = {
  teams: [
    { name: "Baza wiedzy", logo: <Origami />, plan: "Librus" },
    { name: "Acme Corp.", logo: <AudioLinesIcon />, plan: "Startup" },
    { name: "Evil Corp.", logo: <TerminalIcon />, plan: "Free" },
  ],

  actions: [
    { title: "Nowy artykuł", url: "/articles/new", icon: <Plus /> },
    { title: "Odnotuj temat", url: "/categories/new", icon: <Layers2 /> },
  ],

  navMain: [
    { title: "Start", url: "/dashboard", icon: <House /> },
    { title: "Baza artykułów", url: "/articles", icon: <BookSearch /> },
    { title: "Przydatne linki", url: "/important-links", icon: <Link /> },
    {
      title: "Rejestr tematów",
      url: "/register-activity",
      icon: <NotepadText />,
    },
    { title: "Sekcje FAQ", url: "/faqs", icon: <Library /> },
    { title: "Statystyki", url: "/stats", icon: <ChartNoAxesCombined /> },
    { title: "Narzędzia sieciowe", url: "/network-tools", icon: <Network /> },
    { title: "Szkoły projektowe", url: "/schools", icon: <School /> },
    { title: "Działy i kontakty", url: "/departments", icon: <NotebookTabs /> },
    { title: "Zabawne wiad.", url: "/fun", icon: <Smile /> },
    { title: "Oczekujące", url: "/pending", icon: <PieChartIcon /> },
  ],

  review: [
    {
      title: "Nowe artykuły",
      url: "/draft-articles",
      icon: <FilePlus />,
    },
    {
      title: "Weryfikacja okresowa",
      url: "/review-scheduled-articles",
      icon: <CalendarClock />,
    },
  ],

  projects: [
    { name: "Ulubione artykuły", url: "#", icon: <Heart /> },
    { name: "Kolekcje", url: "#", icon: <Layers2 /> },
    { name: "Wpisy", url: "#", icon: <Newspaper /> },
  ],

  others: [
    { name: "Ustawienia", url: "/settings", icon: <Settings /> },
    { name: "Zgłoszenia", url: "/feedback", icon: <MailQuestionMark /> },
    { name: "Lista zmian", url: "/changelog", icon: <CircleQuestionMark /> },
  ],
};

interface IProps extends React.ComponentProps<typeof Sidebar> {
  user: AuthUserData;
}

export function AppSidebar({ user, ...props }: IProps) {
  return (
    <Sidebar
      collapsible="icon"
      className="overflow-hidden border-r bg-sidebar/80 backdrop-blur"
      {...props}
    >
      {/* HEADER */}
      <SidebarHeader className="px-2 py-3">
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>

      {/* CONTENT */}
      <SidebarContent className="px-2.5 py-4 space-y-5">
        {/* QUICK ACTIONS */}
        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">
            Szybkie akcje
          </SidebarGroupLabel>

          <SidebarMenu className="gap-1">
            {data.actions.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  tooltip={item.title}
                  className="
    h-[38px]
    px-3
    gap-2.5
    rounded-lg
    group-data-[collapsible=icon]:size-10
    group-data-[collapsible=icon]:p-0
  "
                >
                  <RouterLink to={item.url}>
                    {item.icon}
                    <span>{item.title}</span>
                  </RouterLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        {/* MAIN NAVIGATION */}
        <NavMain items={data.navMain} />

        {/* PROJECTS */}
        <NavProjects projects={data.projects} />

        {/* REVIEW */}
        <NavReview items={data.review} />

        {/* OTHERS */}
        <NavOthers others={data.others} />
      </SidebarContent>

      {/* FOOTER */}
      <SidebarFooter className="border-t p-2">
        <NavUser user={user} />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
