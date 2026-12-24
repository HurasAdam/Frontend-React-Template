/** @copyright 2026 Adam Huras · @license Apache-2.0 */
import {
  ArrowRight,
  Building2,
  ExternalLink,
  Grid2X2,
  List,
  School,
  Search,
  X,
} from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useFindPublicJstProjectsQuery } from "../../../../hooks/jst-projects/queries/use-jst-projects.queries";

type ViewMode = "grid" | "list";

export type JstProject = {
  id: string;
  name: string;
  description: string;
  serviceUrl: string;
  isPublic: boolean;
  createdAt: string;
  schoolsCount: number;
};

export const ProjectsPage = () => {
  const {
    data: projects = [],
    isLoading,
    isError,
  } = useFindPublicJstProjectsQuery();

  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [search, setSearch] = useState("");

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    return query
      ? projects.filter((project: JstProject) =>
          project.name.toLowerCase().includes(query),
        )
      : projects;
  }, [projects, search]);

  return (
    <section className="mx-auto w-full space-y-5 text-foreground">
      {/* Jeden kompaktowy nagłówek z narzędziami. */}
      <header className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8.5 shrink-0 items-center justify-center rounded-lg border border-primary/10 bg-primary/5 text-primary">
              <Building2
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.7}
              />
            </div>

            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-semibold tracking-tight text-foreground">
                Projekty
              </h1>

              {!isLoading && !isError && (
                <span
                  className="inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-border bg-muted/50 px-1.5 text-[11px] font-medium tabular-nums text-muted-foreground"
                  aria-label={`Liczba projektów: ${projects.length}`}
                >
                  {projects.length}
                </span>
              )}
            </div>
          </div>

          <p className="max-w-xl text-[13px] leading-5 text-muted-foreground">
            Wybierz projekt, aby znaleźć placówkę i jej dane.
          </p>
        </div>

        <div className="flex w-full min-w-0 items-center gap-2 lg:max-w-md">
          <SearchField
            value={search}
            onChange={setSearch}
            label="Wyszukaj projekt"
            placeholder="Wyszukaj projekt…"
          />

          <div
            role="group"
            aria-label="Sposób wyświetlania projektów"
            className="flex shrink-0 gap-1 rounded-xl border border-border bg-muted/40 p-1"
          >
            <ViewButton
              active={viewMode === "grid"}
              label="Widok kart"
              onClick={() => setViewMode("grid")}
            >
              <Grid2X2 aria-hidden="true" className="size-4" />
            </ViewButton>

            <ViewButton
              active={viewMode === "list"}
              label="Widok listy"
              onClick={() => setViewMode("list")}
            >
              <List aria-hidden="true" className="size-4" />
            </ViewButton>
          </div>
        </div>
      </header>

      {search.trim() && !isLoading && !isError && (
        <p role="status" className="text-xs text-muted-foreground">
          Wyniki wyszukiwania: {filteredProjects.length}
        </p>
      )}

      {isLoading ? (
        <div
          role="status"
          aria-label="Ładowanie projektów"
          className={cn(
            "grid gap-4",
            viewMode === "grid" && "sm:grid-cols-2 xl:grid-cols-3",
          )}
        >
          {[0, 1, 2].map((key) => (
            <div
              key={key}
              className={cn(
                "animate-pulse rounded-xl border border-border bg-muted/40 motion-reduce:animate-none",
                viewMode === "grid" ? "h-44" : "h-20",
              )}
            />
          ))}
          <span className="sr-only">Ładowanie projektów…</span>
        </div>
      ) : isError ? (
        <div role="alert">
          <EmptyState title="Nie udało się pobrać projektów">
            Odśwież stronę i spróbuj ponownie.
          </EmptyState>
        </div>
      ) : filteredProjects.length === 0 ? (
        <EmptyState
          title={
            search.trim()
              ? "Nie znaleziono projektów"
              : "Brak dostępnych projektów"
          }
          action={
            search ? (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="rounded text-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Pokaż wszystkie projekty
              </button>
            ) : null
          }
        >
          {search.trim()
            ? "Sprawdź nazwę projektu lub usuń wyszukiwaną frazę."
            : "Aktualnie nie ma dostępnych projektów."}
        </EmptyState>
      ) : viewMode === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project: JstProject) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <ProjectTable projects={filteredProjects} />
      )}
    </section>
  );
};

function ViewButton({
  active,
  label,
  onClick,
  children,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "flex size-8 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary motion-reduce:transition-none",
        active
          ? "bg-card text-primary shadow-sm"
          : "text-muted-foreground hover:bg-card/60 hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function ProjectCard({ project }: { project: JstProject }) {
  return (
    <article className="group relative flex flex-col rounded-xl border border-border bg-card p-5 transition-[border-color,box-shadow] duration-200 hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 motion-reduce:transition-none">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/5 text-primary">
          <Building2 aria-hidden="true" className="size-5" strokeWidth={1.6} />
        </div>

        <div className="min-w-0 flex-1 pt-0.5">
          <Link
            to={`/jst-projects/${project.id}/details`}
            className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary after:absolute after:inset-0 after:rounded-xl"
          >
            <h2 className="break-words text-base font-semibold tracking-tight transition-colors group-hover:text-primary">
              {project.name}
            </h2>
            <span className="sr-only"> — otwórz projekt</span>
          </Link>

          <p className="mt-1 text-xs text-muted-foreground">Projekt JST</p>
        </div>

        <ArrowRight
          aria-hidden="true"
          className="mt-2 size-4 shrink-0 text-muted-foreground transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-primary motion-reduce:transition-none"
        />
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
        <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
          <School aria-hidden="true" className="size-4 shrink-0" />
          {formatSchoolsCount(project.schoolsCount)}
        </span>

        <span aria-hidden="true" className="text-xs font-medium text-primary">
          Szczegóły
        </span>
      </div>

      {project.serviceUrl && (
        <a
          href={project.serviceUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Strona logowania — ${project.name} (nowa karta)`}
          className="relative z-10 mt-3 inline-flex w-fit items-center gap-1.5 rounded text-xs text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          Strona logowania
          <ExternalLink aria-hidden="true" className="size-3" />
        </a>
      )}
    </article>
  );
}

function ProjectTable({ projects }: { projects: JstProject[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full min-w-[560px] text-left text-sm">
        <caption className="sr-only">Lista projektów JST</caption>
        <thead className="border-b border-border bg-muted/40 text-xs text-muted-foreground">
          <tr>
            <th scope="col" className="px-5 py-3 font-medium">
              Projekt
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              Placówki
            </th>
            <th scope="col" className="px-5 py-3 font-medium">
              System
            </th>
            <th scope="col" className="w-14 px-5 py-3">
              <span className="sr-only">Przejdź do projektu</span>
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-border">
          {projects.map((project) => (
            <tr
              key={project.id}
              className="transition-colors hover:bg-primary/[0.025]"
            >
              <td className="px-5 py-4">
                <Link
                  to={`/jst-projects/${project.id}/details`}
                  className="inline-flex items-center gap-3 rounded-lg font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/5 text-primary">
                    <Building2
                      aria-hidden="true"
                      className="size-4"
                      strokeWidth={1.7}
                    />
                  </span>
                  <span>{project.name}</span>
                </Link>
              </td>

              <td className="px-5 py-4 text-muted-foreground">
                {formatSchoolsCount(project.schoolsCount)}
              </td>

              <td className="px-5 py-4">
                {project.serviceUrl ? (
                  <a
                    href={project.serviceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Strona logowania — ${project.name} (nowa karta)`}
                    className="inline-flex items-center gap-1.5 rounded text-xs text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Strona logowania
                    <ExternalLink aria-hidden="true" className="size-3" />
                  </a>
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </td>

              <td className="px-5 py-4">
                <Link
                  to={`/jst-projects/${project.id}/details`}
                  aria-label={`Otwórz projekt ${project.name}`}
                  className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SearchField({
  value,
  onChange,
  placeholder,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
}) {
  return (
    <div className="relative min-w-0 flex-1">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />

      <Input
        type="search"
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-10 rounded-xl border-border bg-card pl-10 pr-10 text-sm shadow-none focus-visible:ring-primary/30 [&::-webkit-search-cancel-button]:hidden"
      />

      {value && (
        <button
          type="button"
          aria-label="Wyczyść wyszukiwanie"
          onClick={() => onChange("")}
          className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <X aria-hidden="true" className="size-3.5" />
        </button>
      )}
    </div>
  );
}

function EmptyState({
  title,
  children,
  action,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-border bg-card px-6 py-12 text-center">
      <div className="mb-4 flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
        <Search aria-hidden="true" className="size-5" />
      </div>
      <h2 className="text-sm font-semibold">{title}</h2>
      <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
        {children}
      </p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

function formatSchoolsCount(count: number): string {
  if (count === 0) return "Brak szkół";
  if (count === 1) return "1 szkoła";

  const few =
    count % 10 >= 2 &&
    count % 10 <= 4 &&
    !(count % 100 >= 12 && count % 100 <= 14);

  return `${count} ${few ? "szkoły" : "szkół"}`;
}
