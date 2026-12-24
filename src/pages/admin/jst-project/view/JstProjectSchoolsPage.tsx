/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Database,
  Fingerprint,
  Mail,
  MapPin,
  MoreHorizontal,
  Pencil,
  Phone,
  Plus,
  School,
  Search,
  Trash2,
  X,
} from "lucide-react";

import { useFindJstProjectQuery } from "../../../../hooks/jst-projects/queries/use-jst-projects.queries";
import { Header } from "../components/Header";
import { JstSchoolModalsSection } from "../components/JstSchoolModalsSection";
import { useJstSchoolModal } from "../hooks/useJstSchoolModal";

interface IProjectSchool {
  id: string;
  name: string;
  address: string;
  email: string;
  phone: string;
  szId: string;
  libId: string;
}

interface JstProjectSchoolsPageProps {
  onEditSchool?: (school: IProjectSchool) => void;
  onDeleteSchool?: (school: IProjectSchool) => void;
}

const pluralizeSchools = (count: number) => {
  if (count === 1) return "szkoła";
  if (count >= 2 && count <= 4) return "szkoły";
  return "szkół";
};

export function JstProjectSchoolsPage({
  onEditSchool,
  onDeleteSchool,
}: JstProjectSchoolsPageProps = {}) {
  const schoolModal = useJstSchoolModal();
  const { projectId } = useParams();

  const { data } = useFindJstProjectQuery(projectId);

  const [search, setSearch] = useState("");

  const schools: IProjectSchool[] = data?.schools ?? [];

  const filteredSchools = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) return schools;

    return schools.filter((school) =>
      [
        school.name,
        school.address,
        school.email,
        school.phone,
        school.szId,
        school.libId,
      ].some((value) => value.toLowerCase().includes(normalizedSearch)),
    );
  }, [schools, search]);

  const clearSearch = () => setSearch("");

  return (
    <main className="min-h-screen min-w-0 text-foreground">
      <div className="w-full min-w-0">
        <Header
          projectId={projectId ?? ""}
          projectName={data?.name ?? "Projekt JST"}
          activeTab="schools"
          schoolsCount={schools.length}
        />

        <section className="mb-8 min-w-0 space-y-4">
          {/* Section heading */}

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="min-w-0 space-y-0.5">
              <h2 className="text-sm font-semibold tracking-tight">
                Szkoły projektu
              </h2>

              <p className="text-[11px] text-muted-foreground">
                Lista placówek przypisanych do projektu JST.
              </p>
            </div>

            <Button
              type="button"
              size="sm"
              onClick={schoolModal.openAdd}
              className="h-8 gap-2 rounded-lg px-3 text-xs"
            >
              <Plus className="size-3.5" />
              Nowa szkoła
            </Button>
          </div>

          {/* Search */}

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" />

              <Input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Szukaj szkoły, adresu, identyfikatora..."
                className="h-9 border-border/70 bg-background pl-9 pr-9 text-xs shadow-none placeholder:text-muted-foreground/60 focus-visible:border-primary/40 focus-visible:ring-2 focus-visible:ring-primary/10"
              />

              {search && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Wyczyść wyszukiwanie"
                  className="absolute right-1.5 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>

            <p className="shrink-0 text-right text-[11px] tabular-nums text-muted-foreground">
              Wyświetlono{" "}
              <span className="font-medium text-foreground">
                {filteredSchools.length}
              </span>{" "}
              z {schools.length} {pluralizeSchools(schools.length)}
            </p>
          </div>

          {/* Empty state */}

          {filteredSchools.length === 0 ? (
            <div className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border border-dashed border-border/70 px-6 py-10 text-center">
              <div className="mb-3 flex size-11 items-center justify-center rounded-xl border border-border/70 bg-card">
                <Search className="size-5 text-muted-foreground" />
              </div>

              <h3 className="text-sm font-semibold">
                {search ? "Nie znaleziono szkół" : "Brak przypisanych szkół"}
              </h3>

              <p className="mt-1.5 max-w-xs text-xs leading-5 text-muted-foreground">
                {search
                  ? "Zmień kryteria wyszukiwania, aby zobaczyć dostępne placówki."
                  : "Do tego projektu nie przypisano jeszcze żadnych szkół."}
              </p>

              {search && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={clearSearch}
                  className="mt-4 h-8 rounded-lg px-3 text-xs"
                >
                  Wyczyść wyszukiwanie
                </Button>
              )}

              {!search && (
                <Button
                  type="button"
                  size="sm"
                  onClick={schoolModal.openAdd}
                  className="mt-4 h-8 gap-2 rounded-lg px-3 text-xs"
                >
                  <Plus className="size-3.5" />
                  Dodaj szkołę
                </Button>
              )}
            </div>
          ) : (
            /* Schools list */

            <div className="@container min-w-0 overflow-hidden rounded-xl border border-border/70 bg-card">
              {/* Table header */}

              <div
                className="
                  hidden grid-cols-[minmax(0,1.5fr)_minmax(0,1.2fr)_minmax(110px,0.65fr)_40px]
                  items-center gap-4 border-b border-border/70 bg-muted/30
                  px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.09em]
                  text-muted-foreground @2xl:grid
                "
              >
                <span>Szkoła</span>
                <span>Dane kontaktowe</span>
                <span>Identyfikatory</span>
                <span className="sr-only">Akcje</span>
              </div>

              {/* School rows */}

              <div className="divide-y divide-border/70">
                {filteredSchools.map((school) => (
                  <div
                    key={school.id}
                    className="
                      group grid min-w-0 grid-cols-1 items-center gap-3
                      px-4 py-4 transition-colors hover:bg-muted/35
                      sm:px-5
                      @2xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1.2fr)_minmax(110px,0.65fr)_40px]
                      @2xl:gap-4
                    "
                  >
                    {/* School information */}

                    <div className="flex min-w-0 items-start gap-3">
                      <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-muted/40">
                        <School className="size-4 text-muted-foreground" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="break-words text-[13px] font-semibold leading-5 tracking-[-0.01em] text-foreground">
                          {school.name}
                        </h3>

                        <div className="mt-1 flex min-w-0 items-start gap-1.5">
                          <MapPin className="mt-0.5 size-3 shrink-0 text-muted-foreground/70" />

                          <p className="min-w-0 break-words text-[11px] leading-4 text-muted-foreground">
                            {school.address}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Contact information */}

                    <div className="flex min-w-0 flex-col gap-1.5 pl-12 @2xl:pl-0">
                      <div className="flex min-w-0 items-center gap-2">
                        <Mail className="size-3.5 shrink-0 text-muted-foreground/70" />

                        <span className="min-w-0 break-all text-[11px] text-muted-foreground">
                          {school.email || "Nie podano"}
                        </span>
                      </div>

                      <div className="flex min-w-0 items-center gap-2">
                        <Phone className="size-3.5 shrink-0 text-muted-foreground/70" />

                        <span className="text-[11px] text-muted-foreground">
                          {school.phone || "Nie podano"}
                        </span>
                      </div>
                    </div>

                    {/* Identifiers */}

                    <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 pl-12 @2xl:flex-col @2xl:items-start @2xl:gap-1 @2xl:pl-0">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <Fingerprint className="size-3.5 shrink-0 text-muted-foreground/70" />

                        <span className="text-[11px] text-muted-foreground">
                          SZ ID:
                        </span>

                        <span className="font-mono text-[11px] font-medium tabular-nums text-foreground">
                          {school.szId || "—"}
                        </span>
                      </div>

                      <div className="flex min-w-0 items-center gap-1.5">
                        <Database className="size-3.5 shrink-0 text-muted-foreground/70" />

                        <span className="text-[11px] text-muted-foreground">
                          LIB ID:
                        </span>

                        <span className="font-mono text-[11px] font-medium tabular-nums text-foreground">
                          {school.libId || "—"}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}

                    <div className="flex items-center justify-end">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="size-8 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
                            aria-label={`Więcej opcji dla szkoły: ${school.name}`}
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                          align="end"
                          sideOffset={8}
                          className="w-52 rounded-2xl border-border/70 bg-popover p-1.5 shadow-xl"
                        >
                          <div className="px-3 py-2.5">
                            <p className="text-xs font-semibold text-foreground">
                              Zarządzanie szkołą
                            </p>

                            <p className="mt-0.5 text-[11px] text-muted-foreground">
                              Dostępne akcje
                            </p>
                          </div>

                          <DropdownMenuSeparator className="bg-border/60" />

                          <DropdownMenuItem
                            onSelect={() => schoolModal.openEdit(school)}
                            className="cursor-pointer rounded-xl px-2.5 py-2.5"
                          >
                            <div className="mr-2.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                              <Pencil className="size-4 text-muted-foreground" />
                            </div>

                            <div>
                              <p className="text-sm font-medium text-foreground">
                                Edytuj
                              </p>

                              <p className="text-[11px] text-muted-foreground">
                                Zmień dane szkoły
                              </p>
                            </div>
                          </DropdownMenuItem>

                          <DropdownMenuSeparator className="my-1 bg-border/60" />

                          <DropdownMenuItem
                            onSelect={() => schoolModal.openDelete(school)}
                            className="cursor-pointer rounded-xl px-2.5 py-2.5 text-destructive focus:bg-destructive/10 focus:text-destructive"
                          >
                            <div className="mr-2.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-destructive/10">
                              <Trash2 className="size-4" />
                            </div>

                            <div>
                              <p className="text-sm font-medium">Usuń</p>

                              <p className="text-[11px] text-destructive/70">
                                Usuń szkołę z projektu
                              </p>
                            </div>
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      <JstSchoolModalsSection
        type={schoolModal.type}
        jstProjectId={projectId ?? ""}
        school={schoolModal.selectedSchool}
        onClose={schoolModal.close}
      />
    </main>
  );
}
