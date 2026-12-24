/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { ArrowLeft, School, Settings } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

interface JstProjectPageHeaderProps {
  projectId: string;
  projectName: string;
  activeTab: "schools" | "settings";
  schoolsCount?: number;
}

export function Header({
  projectId,
  projectName,
  activeTab,
  schoolsCount,
}: JstProjectPageHeaderProps) {
  const tabs = [
    {
      label: "Lista szkół",
      to: `/admin/jst-projects/${projectId}/schools`,
      value: "schools",
      icon: School,
    },
    {
      label: "Ustawienia projektu",
      to: `/admin/jst-projects/${projectId}/settings`,
      value: "settings",
      icon: Settings,
    },
  ] as const;

  return (
    <>
      {/* Breadcrumbs */}

      <header className="mb-6 flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-center">
        <Button
          asChild
          type="button"
          variant="outline"
          size="sm"
          className="w-fit shrink-0 gap-2"
        >
          <Link to="/admin/jst-projects">
            <ArrowLeft className="size-4" />
            Powrót
          </Link>
        </Button>

        <nav
          aria-label="Okruszki"
          className="flex min-w-0 flex-wrap items-center gap-2 text-xs text-muted-foreground"
        >
          <span>Pomoc techniczna</span>
          <span aria-hidden="true">/</span>
          <Link
            to="/admin/jst-projects"
            className="transition-colors hover:text-foreground"
          >
            Projekty JST
          </Link>
          <span aria-hidden="true">/</span>
          <span className="break-words font-medium text-foreground">
            {projectName}
          </span>
        </nav>
      </header>

      {/* Page title */}

      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight">
          JST - {projectName}
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Zarządzaj listą szkół i ustawieniami projektu
        </p>
      </div>

      {/* Project navigation */}

      <nav
        aria-label="Nawigacja projektu JST"
        className="mb-8 flex items-center gap-1 border-b border-border"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.value;
          const Icon = tab.icon;

          return (
            <Link
              key={tab.value}
              to={tab.to}
              aria-current={isActive ? "page" : undefined}
              className={`
                relative flex items-center gap-2 px-3 py-3 text-sm font-medium
                transition-colors
                ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }
              `}
            >
              <Icon className="size-3.5" />

              {tab.label}

              {tab.value === "schools" && schoolsCount !== undefined && (
                <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-muted-foreground">
                  {schoolsCount}
                </span>
              )}

              {isActive && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-foreground" />
              )}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
