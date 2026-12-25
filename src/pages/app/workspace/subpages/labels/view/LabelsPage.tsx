/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import {
  ArrowDownAZ,
  MoreHorizontal,
  Plus,
  Search,
  Tag,
  Tags,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

type LabelColor =
  | "blue"
  | "red"
  | "violet"
  | "emerald"
  | "amber"
  | "cyan"
  | "pink"
  | "orange";

interface WorkspaceLabel {
  id: string;
  name: string;
  color: LabelColor;
  articlesCount: number;
}

type SortOption = "alphabetical" | "reverse";

const mockLabels: WorkspaceLabel[] = [
  { id: "1", name: "Ważne", color: "amber", articlesCount: 12 },
  { id: "2", name: "Popularne", color: "blue", articlesCount: 8 },
  {
    id: "3",
    name: "Wymaga aktualizacji",
    color: "red",
    articlesCount: 5,
  },
  { id: "4", name: "Nowe", color: "emerald", articlesCount: 4 },
  { id: "5", name: "Instrukcja", color: "violet", articlesCount: 9 },
  {
    id: "6",
    name: "Do weryfikacji",
    color: "cyan",
    articlesCount: 3,
  },
  { id: "7", name: "Procedura", color: "pink", articlesCount: 7 },
  { id: "8", name: "Pomoc techniczna", color: "orange", articlesCount: 0 },
];

const labelColorClasses: Record<LabelColor, string> = {
  blue: "bg-blue-500",
  red: "bg-red-500",
  violet: "bg-violet-500",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
  cyan: "bg-cyan-500",
  pink: "bg-pink-500",
  orange: "bg-orange-500",
};

const getArticleCountLabel = (count: number) => {
  if (count === 1) return "artykuł";
  if (count >= 2 && count <= 4) return "artykuły";
  return "artykułów";
};

export function Labels() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("alphabetical");
  const [labels] = useState<WorkspaceLabel[]>(mockLabels);

  const filteredLabels = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("pl");

    const result = labels.filter((label) =>
      label.name.toLocaleLowerCase("pl").includes(normalizedSearch),
    );

    return [...result].sort((a, b) => {
      const comparison = a.name.localeCompare(b.name, "pl");

      return sort === "alphabetical" ? comparison : -comparison;
    });
  }, [labels, search, sort]);

  const handleAddLabel = () => {
    // TODO: otwarcie modala dodawania etykiety
  };

  const handleEditLabel = (label: WorkspaceLabel) => {
    // TODO: otwarcie modala edycji etykiety
    console.log("Edycja etykiety:", label);
  };

  const handleDeleteLabel = (label: WorkspaceLabel) => {
    // TODO: otwarcie dialogu usuwania etykiety
    console.log("Usuwanie etykiety:", label);
  };

  return (
    <main className="w-full space-y-7 py-5 sm:py-6 lg:py-7">
      <section className="min-w-0 space-y-4">
        {/* Search and sorting */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Szukaj etykiet w tej bibliotece..."
              className="h-10 rounded-lg border-border/70 bg-background pl-9 pr-9 text-[13px] shadow-none placeholder:text-muted-foreground/70 focus-visible:ring-1"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Wyczyść wyszukiwanie"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative shrink-0 sm:w-[190px]">
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortOption)}
                aria-label="Sortowanie etykiet"
                className="h-10 w-full appearance-none rounded-lg border border-border/70 bg-background py-0 pl-9 pr-9 text-[13px] text-foreground outline-none transition-colors hover:bg-muted/40 focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="alphabetical">Alfabetycznie A–Z</option>
                <option value="reverse">Alfabetycznie Z–A</option>
              </select>

              <ArrowDownAZ className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            </div>

            <Button
              type="button"
              onClick={handleAddLabel}
              className="h-10 shrink-0 gap-2 rounded-lg px-3.5 text-[13px] font-medium shadow-none"
            >
              <Plus className="size-4" />
              Dodaj etykietę
            </Button>
          </div>
        </div>

        {/* Labels list */}
        <div className="overflow-hidden rounded-xl border border-border/70 bg-card">
          {/* List header */}
          <div className="flex items-center justify-between border-b border-border/60 bg-muted/20 px-4 py-3">
            <div className="flex items-center gap-2">
              <Tags
                className="size-4 text-muted-foreground"
                strokeWidth={1.8}
              />

              <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                Etykiety biblioteki
              </span>
            </div>

            <span className="text-[11px] tabular-nums text-muted-foreground">
              {filteredLabels.length} z {labels.length}
            </span>
          </div>

          {/* Column labels */}
          {filteredLabels.length > 0 && (
            <div className="hidden items-center border-b border-border/60 bg-muted/10 px-5 py-2.5 sm:flex">
              <span className="flex-1 text-[11px] font-medium text-muted-foreground">
                Nazwa etykiety
              </span>

              <span className="w-[150px] text-right text-[11px] font-medium text-muted-foreground">
                Przypisane artykuły
              </span>

              <span className="w-10" />
            </div>
          )}

          {/* Labels */}
          {filteredLabels.length > 0 ? (
            <div className="divide-y divide-border/60">
              {filteredLabels.map((label) => (
                <div
                  key={label.id}
                  className="group flex min-h-[62px] items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/30 sm:px-5"
                >
                  {/* Label name */}
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-muted/30 text-muted-foreground transition-colors group-hover:bg-background">
                      <Tag className="size-4" strokeWidth={1.7} />
                    </div>

                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`size-2 shrink-0 rounded-full ${labelColorClasses[label.color]}`}
                      />

                      <span className="truncate text-[13px] font-medium text-foreground">
                        {label.name}
                      </span>
                    </div>
                  </div>

                  {/* Article count */}
                  <div className="flex w-[150px] shrink-0 items-center justify-end">
                    <span
                      className={
                        label.articlesCount > 0
                          ? "text-xs tabular-nums text-muted-foreground"
                          : "text-xs text-muted-foreground/60"
                      }
                    >
                      {label.articlesCount > 0
                        ? `${label.articlesCount} ${getArticleCountLabel(
                            label.articlesCount,
                          )}`
                        : "Nieużywana"}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex w-10 shrink-0 justify-end">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          aria-label={`Opcje etykiety ${label.name}`}
                          className="size-8 rounded-lg text-muted-foreground opacity-100 transition-colors hover:bg-muted hover:text-foreground sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                        >
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuItem
                          onClick={() => handleEditLabel(label)}
                        >
                          Edytuj etykietę
                        </DropdownMenuItem>

                        <DropdownMenuSeparator />

                        <DropdownMenuItem
                          onClick={() => handleDeleteLabel(label)}
                          className="text-destructive focus:text-destructive"
                        >
                          Usuń etykietę
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-[260px] flex-col items-center justify-center px-5 text-center">
              <div className="mb-3 flex size-11 items-center justify-center rounded-xl border border-border/70 bg-muted/30 text-muted-foreground">
                <Search className="size-5" strokeWidth={1.6} />
              </div>

              <h3 className="text-sm font-medium text-foreground">
                Nie znaleziono etykiet
              </h3>

              <p className="mt-1 max-w-xs text-xs leading-5 text-muted-foreground">
                Spróbuj zmienić wyszukiwaną frazę.
              </p>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setSearch("")}
                className="mt-3 h-8 gap-1.5 text-xs"
              >
                <X className="size-3.5" />
                Wyczyść wyszukiwanie
              </Button>
            </div>
          )}

          {/* Footer */}
          {filteredLabels.length > 0 && (
            <div className="border-t border-border/60 bg-muted/10 px-4 py-3 sm:px-5">
              <p className="text-[11px] text-muted-foreground">
                Wyświetlono{" "}
                <span className="font-medium tabular-nums text-foreground">
                  {filteredLabels.length}
                </span>{" "}
                z{" "}
                <span className="font-medium tabular-nums text-foreground">
                  {labels.length}
                </span>{" "}
                etykiet
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Labels;
