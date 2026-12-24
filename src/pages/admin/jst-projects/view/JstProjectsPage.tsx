/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import {
  Eye,
  EyeOff,
  FolderKanban,
  Loader2,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  Trash2,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import { useFindJstProjectsQuery } from "../../../../hooks/jst-projects/queries/use-jst-projects.queries";
import JstProjectModalsSection from "../components/JstProjectModalsSection";
import { useAddJstProjectModal } from "../hooks/useAddJstProjectModal";

type JstProjectStatus = "PUBLIC" | "UNPUBLIC";

interface IJstProject {
  id: string;
  name: string;
  description: string;
  isPublic: boolean;
  createdAt: string;
  schoolsCount: number;
}

type JstProjectFilter = "ALL" | JstProjectStatus;

const filters: { label: string; value: JstProjectFilter }[] = [
  { label: "Wszystkie", value: "ALL" },
  { label: "Publiczne", value: "PUBLIC" },
  { label: "Niepubliczne", value: "UNPUBLIC" },
];

const getSchoolsLabel = (count: number) => {
  if (count === 1) return "szkoła";
  if (count >= 2 && count <= 4) return "szkoły";
  return "szkół";
};

export const JstProjectsPage = () => {
  const { data: projects = [], isLoading } = useFindJstProjectsQuery();

  const addJstProjectModal = useAddJstProjectModal();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<JstProjectFilter>("ALL");

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return (projects as IJstProject[]).filter((project) => {
      const matchesFilter =
        activeFilter === "ALL" ||
        (activeFilter === "PUBLIC" && project.isPublic) ||
        (activeFilter === "UNPUBLIC" && !project.isPublic);

      const matchesSearch =
        !normalizedQuery ||
        project.name.toLowerCase().includes(normalizedQuery);

      return matchesFilter && matchesSearch;
    });
  }, [projects, searchQuery, activeFilter]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 || activeFilter !== "ALL";

  const clearFilters = () => {
    setSearchQuery("");
    setActiveFilter("ALL");
  };

  return (
    <div className="mx-auto w-full space-y-8">
      <JstProjectModalsSection
        isOpen={addJstProjectModal.isOpen}
        onClose={addJstProjectModal.close}
        type={addJstProjectModal.type}
      />

      {/* Header */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-semibold tracking-tight">
            Projekty JST
          </h1>

          <p className="text-sm text-muted-foreground">
            Zarządzaj projektami jednostek samorządu terytorialnego.
          </p>
        </div>

        <Button
          onClick={addJstProjectModal.openAddJstProject}
          className="h-9 gap-2 rounded-lg px-3.5"
        >
          <Plus className="size-4" />
          Dodaj projekt
        </Button>
      </div>

      {/* Filters */}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-fit flex-wrap items-center gap-0.5 rounded-lg border border-border/60 bg-muted/30 p-1">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                activeFilter === filter.value
                  ? "bg-background text-foreground shadow-sm ring-1 ring-border/60"
                  : "text-muted-foreground hover:bg-background/60 hover:text-foreground",
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:max-w-[280px]">
          <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground/70" />

          <Input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Szukaj projektu JST..."
            className="h-9 rounded-lg border-border/60 bg-background pl-9 text-xs shadow-none placeholder:text-muted-foreground/60 focus-visible:ring-1"
          />
        </div>
      </div>

      {/* Projects */}

      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="size-5 animate-spin text-muted-foreground" />
        </div>
      ) : filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => {
            const isPublic = project.isPublic;
            const schoolsCount = project.schoolsCount;

            return (
              <article
                key={project.id}
                className="group relative flex min-h-[210px] flex-col overflow-hidden rounded-2xl border border-border/70 bg-card p-5 transition-all duration-200 hover:border-border hover:shadow-[0_8px_30px_-16px_rgba(0,0,0,0.22)] dark:hover:shadow-[0_8px_30px_-16px_rgba(0,0,0,0.6)]"
              >
                {/* Card header */}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-muted/70 text-foreground/80 transition-colors group-hover:bg-muted">
                      <FolderKanban className="size-[18px]" strokeWidth={1.7} />
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span
                        className={cn(
                          "size-1.5 rounded-full",
                          isPublic ? "bg-emerald-500" : "bg-amber-500",
                        )}
                      />

                      <span className="text-[11px] font-medium text-muted-foreground">
                        {isPublic ? "Publiczny" : "Niepubliczny"}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-8 rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        aria-label={`Więcej opcji dla projektu: ${project.name}`}
                      >
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                      align="end"
                      sideOffset={6}
                      className="w-48 rounded-xl border-border/70 p-1.5"
                    >
                      <DropdownMenuItem className="cursor-pointer gap-2.5 rounded-lg px-2.5 py-2 text-xs">
                        {isPublic ? (
                          <EyeOff className="size-3.5 text-muted-foreground" />
                        ) : (
                          <Eye className="size-3.5 text-muted-foreground" />
                        )}

                        {isPublic ? "Ukryj projekt" : "Opublikuj projekt"}
                      </DropdownMenuItem>

                      <DropdownMenuSeparator className="my-1" />

                      <DropdownMenuItem className="cursor-pointer gap-2.5 rounded-lg px-2.5 py-2 text-xs text-destructive focus:bg-destructive/10 focus:text-destructive">
                        <Trash2 className="size-3.5" />
                        Usuń projekt
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Card content - navigation */}

                <Link
                  to={`/admin/jst-projects/${project.id}/schools`}
                  className="mt-7 block min-w-0 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <h3 className="truncate text-[17px] font-semibold tracking-[-0.035em] text-foreground">
                    {project.name}
                  </h3>

                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </Link>

                {/* Card footer */}

                <div className="mt-auto flex items-end justify-between border-t border-border/60 pt-4">
                  <div className="space-y-1">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-semibold leading-none tracking-tight tabular-nums">
                        {schoolsCount}
                      </span>

                      <span className="text-xs text-muted-foreground">
                        {getSchoolsLabel(schoolsCount)}
                      </span>
                    </div>

                    {schoolsCount === 0 && (
                      <p className="text-[11px] text-amber-600 dark:text-amber-500">
                        Brak przypisanych szkół
                      </p>
                    )}
                  </div>

                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="h-8 gap-2 rounded-lg border-border/70 bg-background px-3 text-xs font-medium shadow-none transition-colors hover:bg-muted"
                  >
                    <Link to={`/admin/jst-projects/${project.id}/settings`}>
                      <Settings2 className="size-3.5" />
                      Konfiguruj
                    </Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* Empty state */

        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border/70 px-4 py-16 text-center">
          <div className="flex size-11 items-center justify-center rounded-xl border border-border/60 bg-muted/30">
            <Search className="size-[18px] text-muted-foreground" />
          </div>

          <h3 className="mt-4 text-sm font-semibold tracking-tight">
            Nie znaleziono projektów JST
          </h3>

          <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
            {hasActiveFilters
              ? "Spróbuj zmienić wyszukiwaną frazę lub wybrany filtr."
              : "Nie dodano jeszcze żadnego projektu JST."}
          </p>

          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearFilters}
              className="mt-4 h-8 rounded-lg text-xs"
            >
              Wyczyść filtry
            </Button>
          )}
        </div>
      )}
    </div>
  );
};
