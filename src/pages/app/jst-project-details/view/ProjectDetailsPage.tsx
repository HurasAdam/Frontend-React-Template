/** @copyright 2026 Adam Huras · @license Apache-2.0 */

import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  School,
  Search,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { useFindJstProjectQuery } from "../../../../hooks/jst-projects/queries/use-jst-projects.queries";
import type { JstProjectDetails } from "./project-ui";

type SchoolData = JstProjectDetails["schools"][number];

export const ProjectDetailsPage = () => {
  const [search, setSearch] = useState("");
  const { id } = useParams();

  const { data: project, isLoading, isError } = useFindJstProjectQuery(id);

  const filteredSchools = useMemo(
    () => filterSchools(project?.schools ?? [], search),
    [project?.schools, search],
  );

  if (isLoading) return <ProjectDetailsSkeleton />;

  if (isError || !project) {
    return <ProjectDetailsError />;
  }

  const hasSearch = Boolean(search.trim());

  return (
    <main className="animate-fade-in space-y-9 text-foreground">
      {/* Header */}
      <header className="space-y-6">
        <Link
          to="/jst-projects"
          className="
            group inline-flex items-center gap-2
            text-sm font-medium text-muted-foreground
            transition-colors hover:text-foreground
          "
        >
          <ArrowLeft
            className="size-4 transition-transform group-hover:-translate-x-0.5"
            strokeWidth={1.8}
          />
          Wszystkie projekty
        </Link>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <div
              className="
                flex size-12 shrink-0 items-center justify-center
                rounded-xl border border-primary/10
                bg-primary/10 text-primary
              "
            >
              <School className="size-[23px]" strokeWidth={1.7} />
            </div>

            <div className="min-w-0 space-y-2 pt-0.5">
              <h1 className="text-[22px] font-semibold tracking-[-0.035em] sm:text-2xl">
                {project.name}
              </h1>

              {project.description && (
                <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                  {project.description}
                </p>
              )}
            </div>
          </div>

          {project.serviceUrl && (
            <a
              href={project.serviceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex h-9 shrink-0 items-center justify-center gap-2
                self-start rounded-lg border border-border bg-background
                px-3 text-xs font-medium text-foreground/80
                transition-colors hover:bg-muted/60 hover:text-foreground
              "
            >
              Strona logowania
              <ExternalLink
                className="size-3.5 text-muted-foreground"
                strokeWidth={1.8}
              />
            </a>
          )}
        </div>
      </header>

      {/* Schools */}
      <section className="space-y-5">
        <div
          className="
            flex flex-col gap-4 border-b border-border/70 pb-4
            sm:flex-row sm:items-center sm:justify-between
          "
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h2 className="text-[15px] font-semibold tracking-tight">
                Placówki oświatowe
              </h2>

              <span className="text-xs tabular-nums text-muted-foreground">
                {project.schools.length}
              </span>
            </div>

            <p className="text-[13px] text-muted-foreground">
              Dane kontaktowe i identyfikatory szkół w projekcie.
            </p>
          </div>

          <div className="relative w-full sm:max-w-[320px]">
            <Search
              className="
                pointer-events-none absolute left-3 top-1/2
                size-4 -translate-y-1/2 text-muted-foreground
              "
              strokeWidth={1.8}
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Szukaj placówki"
              placeholder="Szukaj placówki lub identyfikatora..."
              className="
                h-9 w-full rounded-lg border border-input/80
                bg-background pl-9 pr-9 text-[13px]
                outline-none transition-colors
                placeholder:text-muted-foreground/80
                hover:border-input
                focus:border-primary/50 focus:ring-2 focus:ring-primary/10
              "
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Wyczyść wyszukiwanie"
                className="
                  absolute right-2.5 top-1/2 flex size-5
                  -translate-y-1/2 items-center justify-center
                  rounded text-muted-foreground
                  transition-colors hover:bg-muted hover:text-foreground
                "
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Results information */}
        <div className="flex min-h-5 items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground" role="status">
            {hasSearch ? (
              <>
                Wyniki wyszukiwania:{" "}
                <span className="font-medium tabular-nums text-foreground">
                  {filteredSchools.length}
                </span>
              </>
            ) : (
              <>
                Wszystkie placówki:{" "}
                <span className="font-medium tabular-nums text-foreground">
                  {project.schools.length}
                </span>
              </>
            )}
          </p>

          {hasSearch && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="
                shrink-0 text-xs font-medium text-muted-foreground
                transition-colors hover:text-foreground
              "
            >
              Wyczyść filtr
            </button>
          )}
        </div>

        {/* Schools table */}
        {filteredSchools.length > 0 ? (
          <div className="overflow-hidden rounded-xl border border-border/80 bg-card">
            {/* Table header */}
            <div
              className="
                hidden grid-cols-[minmax(190px,1.35fr)_minmax(150px,1fr)_minmax(170px,1.15fr)_100px_100px]
                items-center gap-5 border-b border-border/70
                bg-muted/30 px-5 py-3
                text-[10px] font-semibold uppercase tracking-[0.1em]
                text-muted-foreground xl:grid
              "
            >
              <span>Placówka</span>
              <span>Adres</span>
              <span>Dane kontaktowe</span>
              <span>SZ ID</span>
              <span>LIB ID</span>
            </div>

            {/* Table rows */}
            <div className="divide-y divide-border/60">
              {filteredSchools.map((school) => (
                <SchoolRow key={school.id} school={school} />
              ))}
            </div>
          </div>
        ) : (
          <EmptySchoolsState
            hasSearch={hasSearch}
            onReset={() => setSearch("")}
          />
        )}

        {/* Footer hint */}
        {filteredSchools.length > 0 && (
          <div className="flex items-center gap-2 pt-1">
            <Copy
              className="size-3.5 shrink-0 text-muted-foreground/70"
              strokeWidth={1.8}
            />
            <p className="text-[11px] text-muted-foreground">
              Kliknij identyfikator SZ ID lub LIB ID, aby skopiować go do
              schowka.
            </p>
          </div>
        )}
      </section>
    </main>
  );
};

/* Filtrowanie placówek */

function filterSchools(
  schools: JstProjectDetails["schools"],
  search: string,
): JstProjectDetails["schools"] {
  const query = search.trim().toLocaleLowerCase("pl");

  if (!query) return schools;

  return schools.filter((school) =>
    [
      school.name,
      school.address,
      school.email,
      school.phone,
      school.szId,
      school.libId,
    ].some((value) =>
      String(value ?? "")
        .toLocaleLowerCase("pl")
        .includes(query),
    ),
  );
}

/* Wiersz placówki */

function SchoolRow({ school }: { school: SchoolData }) {
  return (
    <article
      aria-label={school.name}
      className="
        grid gap-5 px-4 py-4 transition-colors
        hover:bg-muted/20 sm:px-5 sm:py-5
        xl:grid-cols-[minmax(190px,1.35fr)_minmax(150px,1fr)_minmax(170px,1.15fr)_100px_100px]
        xl:items-start xl:gap-5
      "
    >
      {/* Name */}
      <div className="flex min-w-0 items-start gap-3">
        <div
          className="
            mt-0.5 flex size-8 shrink-0 items-center justify-center
            rounded-lg border border-border/70 bg-muted/30
          "
        >
          <School className="size-4 text-muted-foreground" strokeWidth={1.7} />
        </div>

        <div className="min-w-0 space-y-1">
          <h3 className="text-[13px] font-medium leading-5 text-foreground">
            {school.name}
          </h3>
        </div>
      </div>

      {/* Address */}
      <div className="flex min-w-0 items-start gap-2.5 text-xs leading-5 text-muted-foreground">
        <MapPin
          className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/70"
          strokeWidth={1.8}
        />

        <span>{school.address || "Brak adresu"}</span>
      </div>

      {/* Contact */}
      <div className="flex min-w-0 flex-col gap-2 text-xs text-muted-foreground">
        {school.email ? (
          <a
            href={`mailto:${school.email}`}
            className="
              group inline-flex min-w-0 items-start gap-2.5
              transition-colors hover:text-primary
            "
          >
            <Mail
              className="
                mt-0.5 size-3.5 shrink-0 text-muted-foreground/70
                group-hover:text-primary
              "
              strokeWidth={1.8}
            />
            <span className="break-all leading-5">{school.email}</span>
          </a>
        ) : (
          <span className="text-muted-foreground/60">Brak adresu e-mail</span>
        )}

        {school.phone ? (
          <a
            href={`tel:${school.phone.replace(/[\s()-]/g, "")}`}
            className="
              group inline-flex items-center gap-2.5
              transition-colors hover:text-primary
            "
          >
            <Phone
              className="
                size-3.5 shrink-0 text-muted-foreground/70
                group-hover:text-primary
              "
              strokeWidth={1.8}
            />
            <span>{school.phone}</span>
          </a>
        ) : (
          <span className="text-muted-foreground/60">Brak telefonu</span>
        )}
      </div>

      {/* Identifiers */}
      <div className="grid grid-cols-2 gap-5 xl:contents">
        <Identifier label="SZ ID" value={school.szId} />
        <Identifier label="LIB ID" value={school.libId} />
      </div>
    </article>
  );
}

/* Identyfikator z kopiowaniem */

function Identifier({
  label,
  value,
}: {
  label: string;
  value?: string | number;
}) {
  const [copied, setCopied] = useState(false);
  const identifier = value?.toString();

  const handleCopy = async () => {
    if (!identifier) return;

    try {
      await navigator.clipboard.writeText(identifier);
      setCopied(true);

      window.setTimeout(() => setCopied(false), 1600);
    } catch (error) {
      console.error("Nie udało się skopiować identyfikatora:", error);
    }
  };

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
        {label}
      </span>

      {identifier ? (
        <button
          type="button"
          onClick={handleCopy}
          title={`Kopiuj ${label}: ${identifier}`}
          aria-label={`Kopiuj ${label}: ${identifier}`}
          className="
            group inline-flex w-fit max-w-full items-center gap-1.5
            rounded-sm font-mono text-[13px] font-semibold
            text-foreground/85 transition-colors hover:text-primary
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-primary/40
          "
        >
          <span className="truncate">{identifier}</span>

          {copied ? (
            <Check
              className="size-3.5 shrink-0 text-emerald-600"
              strokeWidth={2}
            />
          ) : (
            <Copy
              className="
                size-3 shrink-0 text-muted-foreground/0
                transition-colors group-hover:text-muted-foreground
              "
              strokeWidth={1.8}
            />
          )}
        </button>
      ) : (
        <span className="text-xs text-muted-foreground/60">Brak danych</span>
      )}
    </div>
  );
}

/* Pusty stan */

function EmptySchoolsState({
  hasSearch,
  onReset,
}: {
  hasSearch: boolean;
  onReset: () => void;
}) {
  return (
    <div
      className="
        flex min-h-[240px] flex-col items-center justify-center
        rounded-xl border border-border/80 bg-card px-6 py-10 text-center
      "
      role="status"
    >
      <div
        className="
          mb-4 flex size-10 items-center justify-center
          rounded-xl border border-border/70 bg-muted/30
        "
      >
        {hasSearch ? (
          <Search className="size-4 text-muted-foreground" strokeWidth={1.7} />
        ) : (
          <School className="size-4 text-muted-foreground" strokeWidth={1.7} />
        )}
      </div>

      <h3 className="text-sm font-semibold tracking-tight text-foreground">
        {hasSearch ? "Nie znaleziono placówki" : "Brak przypisanych szkół"}
      </h3>

      <p className="mt-1.5 max-w-sm text-[13px] leading-5 text-muted-foreground">
        {hasSearch
          ? "Nie znaleziono placówki pasującej do podanej frazy. Spróbuj zmienić wyszukiwanie."
          : "Do tego projektu nie przypisano jeszcze żadnych placówek."}
      </p>

      {hasSearch && (
        <button
          type="button"
          onClick={onReset}
          className="
            mt-4 text-xs font-semibold text-primary
            transition-colors hover:text-primary/80
          "
        >
          Pokaż wszystkie placówki
        </button>
      )}
    </div>
  );
}

/* Stan ładowania */

function ProjectDetailsSkeleton() {
  return (
    <main className="animate-pulse space-y-9">
      <div className="h-5 w-36 rounded bg-muted" />

      <div className="flex items-start gap-4">
        <div className="size-12 shrink-0 rounded-xl bg-muted" />

        <div className="flex-1 space-y-3 pt-1">
          <div className="h-6 w-56 max-w-full rounded bg-muted" />
          <div className="h-4 w-96 max-w-full rounded bg-muted" />
        </div>
      </div>

      <section className="space-y-5">
        <div className="flex flex-col gap-4 border-b border-border/70 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="h-5 w-40 rounded bg-muted" />
            <div className="h-3 w-64 rounded bg-muted" />
          </div>

          <div className="h-9 w-full rounded-lg bg-muted sm:max-w-[320px]" />
        </div>

        <div className="overflow-hidden rounded-xl border border-border/80">
          <div className="divide-y divide-border/60">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="flex gap-4 px-5 py-5">
                <div className="size-8 shrink-0 rounded-lg bg-muted" />

                <div className="flex-1 space-y-2">
                  <div className="h-3 w-1/3 rounded bg-muted" />
                  <div className="h-3 w-1/2 rounded bg-muted" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

/* Błąd pobierania projektu */

function ProjectDetailsError() {
  return (
    <main className="animate-fade-in space-y-6">
      <Link
        to="/jst-projects"
        className="
          inline-flex items-center gap-2
          text-sm font-medium text-muted-foreground
          transition-colors hover:text-foreground
        "
      >
        <ArrowLeft className="size-4" strokeWidth={1.8} />
        Wszystkie projekty
      </Link>

      <div className="py-12 text-center">
        <School
          className="mx-auto mb-3 size-8 text-muted-foreground/60"
          strokeWidth={1.5}
        />

        <h2 className="text-sm font-semibold text-foreground">
          Nie udało się pobrać projektu
        </h2>

        <p className="mt-1 text-[13px] text-muted-foreground">
          Wystąpił problem podczas pobierania danych. Spróbuj ponownie później.
        </p>
      </div>
    </main>
  );
}
