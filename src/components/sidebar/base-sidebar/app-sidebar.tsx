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
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

import {
  AudioLinesIcon,
  BookOpen,
  BookSearch,
  CalendarClock,
  ChartNoAxesCombined,
  CircleQuestionMark,
  Layers2,
  LayoutDashboard,
  Link,
  MailQuestionMark,
  Network,
  Newspaper,
  NotebookTabs,
  NotepadText,
  Origami,
  School,
  Settings,
  Smile,
  TerminalIcon,
  Zap,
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
    // { title: "Nowy artykuł", url: "/articles/new", icon: <Plus /> },
    // { title: "Odnotuj temat", url: "/categories/new", icon: <Layers2 /> },
  ],

  navMain: [
    { title: "Tablica", url: "/dashboard", icon: <LayoutDashboard /> },
    { title: "Baza artykułów", url: "/articles", icon: <BookSearch /> },
    { title: "Sekcje FAQ", url: "/faqs", icon: <BookOpen /> },
    { title: "Przydatne linki", url: "/important-links", icon: <Link /> },
    {
      title: "Rejestr zgłoszeń",
      url: "/register-activity",
      icon: <NotepadText />,
    },
    { title: "Szkoły projektowe", url: "/jst-projects", icon: <School /> },
    { title: "Działy i kontakty", url: "/departments", icon: <NotebookTabs /> },
    { title: "Narzędzia sieciowe", url: "/network-tools", icon: <Network /> },

    { title: "Statystyki", url: "/stats", icon: <ChartNoAxesCombined /> },

    { title: "Zabawne wiad.", url: "/fun", icon: <Smile /> },
  ],

  review: [
    {
      title: "Nowe artykuły",
      url: "/draft-articles",
      icon: <Zap />,
    },
    {
      title: "Weryfikacja okresowa",
      url: "/review-scheduled-articles",
      icon: <CalendarClock />,
    },
  ],

  projects: [
    { name: "Kolekcje", url: "/my-workspaces", icon: <Layers2 /> },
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
      className="overflow-hidden border-border/70 border-r bg-sidebar backdrop-blur"
      {...props}
    >
      {/* HEADER */}
      <SidebarHeader className="px-2 py-2">
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>

      {/* CONTENT */}
      <SidebarContent className="px-0.5 py-4 space-y-3">
        {/* QUICK ACTIONS */}
        <SidebarGroup className="p-0.5  ">
          {/* <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">
            Szybkie akcje
          </SidebarGroupLabel> */}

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
