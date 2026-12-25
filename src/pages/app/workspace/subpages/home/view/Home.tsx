/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import {
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  FileText,
  Folder,
  Search,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface WorkspaceFolder {
  id: string;
  name: string;
  color: string;
}

interface WorkspaceArticle {
  id: string;
  title: string;
  description: string;
  folderId: string;
  updatedAt: string;
  updatedLabel: string;
  author: string;
}

type SortOption = "recent" | "oldest" | "alphabetical";

const workspace = {
  name: "Materiały zespołu",
  emoji: "📚",
  description: "Wspólna przestrzeń na wiedzę, instrukcje i materiały zespołu.",
  membersCount: 8,
};

const folders: WorkspaceFolder[] = [
  { id: "instructions", name: "Instrukcje", color: "bg-blue-500" },
  { id: "procedures", name: "Procedury", color: "bg-emerald-500" },
  { id: "documentation", name: "Dokumentacja", color: "bg-amber-500" },
  { id: "contacts", name: "Kontakty", color: "bg-violet-500" },
  { id: "other", name: "Pozostałe", color: "bg-muted-foreground" },
];

const articles: WorkspaceArticle[] = [
  {
    id: "1",
    title: "Konfiguracja konta użytkownika",
    description:
      "Instrukcja konfiguracji konta oraz podstawowych ustawień użytkownika.",
    folderId: "instructions",
    updatedAt: "2026-12-22",
    updatedLabel: "22 gru 2026",
    author: "Adam Huras",
  },
  {
    id: "2",
    title: "Procedura obsługi zgłoszenia",
    description:
      "Standardowy przebieg obsługi zgłoszeń i komunikacji z klientem.",
    folderId: "procedures",
    updatedAt: "2026-12-20",
    updatedLabel: "20 gru 2026",
    author: "Anna Kowalska",
  },
  {
    id: "3",
    title: "Resetowanie hasła",
    description:
      "Sposób postępowania w przypadku utraty lub zablokowania hasła.",
    folderId: "instructions",
    updatedAt: "2026-12-19",
    updatedLabel: "19 gru 2026",
    author: "Adam Huras",
  },
  {
    id: "4",
    title: "Kontakty do administratorów",
    description:
      "Lista kontaktów do administratorów i osób odpowiedzialnych za systemy.",
    folderId: "contacts",
    updatedAt: "2026-12-17",
    updatedLabel: "17 gru 2026",
    author: "Michał Nowak",
  },
  {
    id: "5",
    title: "Dokumentacja techniczna",
    description:
      "Zestawienie najważniejszych informacji technicznych i konfiguracji.",
    folderId: "documentation",
    updatedAt: "2026-12-15",
    updatedLabel: "15 gru 2026",
    author: "Anna Kowalska",
  },
  {
    id: "6",
    title: "Przygotowanie stanowiska pracy",
    description:
      "Lista czynności niezbędnych przy przygotowaniu nowego stanowiska.",
    folderId: "procedures",
    updatedAt: "2026-12-12",
    updatedLabel: "12 gru 2026",
    author: "Adam Huras",
  },
  {
    id: "7",
    title: "Najczęściej zadawane pytania",
    description:
      "Odpowiedzi na najczęściej pojawiające się pytania użytkowników.",
    folderId: "other",
    updatedAt: "2026-12-10",
    updatedLabel: "10 gru 2026",
    author: "Michał Nowak",
  },
  {
    id: "8",
    title: "Przygotowanie stanowiska pracy",
    description:
      "Lista czynności niezbędnych przy przygotowaniu nowego stanowiska.",
    folderId: "procedures",
    updatedAt: "2026-12-12",
    updatedLabel: "12 gru 2026",
    author: "Adam Huras",
  },
  {
    id: "9",
    title: "Najczęściej zadawane pytania",
    description:
      "Odpowiedzi na najczęściej pojawiające się pytania użytkowników.",
    folderId: "other",
    updatedAt: "2026-12-10",
    updatedLabel: "10 gru 2026",
    author: "Michał Nowak",
  },
  {
    id: "10",
    title: "Przygotowanie stanowiska pracy",
    description:
      "Lista czynności niezbędnych przy przygotowaniu nowego stanowiska.",
    folderId: "procedures",
    updatedAt: "2026-12-12",
    updatedLabel: "12 gru 2026",
    author: "Adam Huras",
  },
  {
    id: "11",
    title: "Najczęściej zadawane pytania",
    description:
      "Odpowiedzi na najczęściej pojawiające się pytania użytkowników.",
    folderId: "other",
    updatedAt: "2026-12-10",
    updatedLabel: "10 gru 2026",
    author: "Michał Nowak",
  },
  {
    id: "12",
    title: "Przygotowanie stanowiska pracy",
    description:
      "Lista czynności niezbędnych przy przygotowaniu nowego stanowiska.",
    folderId: "procedures",
    updatedAt: "2026-12-12",
    updatedLabel: "12 gru 2026",
    author: "Adam Huras",
  },
  {
    id: "13",
    title: "Najczęściej zadawane pytania",
    description:
      "Odpowiedzi na najczęściej pojawiające się pytania użytkowników.",
    folderId: "other",
    updatedAt: "2026-12-10",
    updatedLabel: "10 gru 2026",
    author: "Michał Nowak",
  },
];

const sortOptions: {
  value: SortOption;
  label: string;
}[] = [
  { value: "recent", label: "Ostatnio aktualizowane" },
  { value: "oldest", label: "Najdawniej aktualizowane" },
  { value: "alphabetical", label: "Alfabetycznie" },
];

const getArticleCountLabel = (count: number) => {
  if (count === 1) return "artykuł";
  if (count >= 2 && count <= 4) return "artykuły";
  return "artykułów";
};

export function WorkspaceArticlesPage() {
  const [search, setSearch] = useState("");
  const [selectedFolder, setSelectedFolder] = useState("all");
  const [sort, setSort] = useState<SortOption>("recent");
  const [folderPickerOpen, setFolderPickerOpen] = useState(false);

  const filteredArticles = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("pl");

    const result = articles.filter((article) => {
      const matchesSearch =
        !normalizedSearch ||
        article.title.toLocaleLowerCase("pl").includes(normalizedSearch);

      const matchesFolder =
        selectedFolder === "all" || article.folderId === selectedFolder;

      return matchesSearch && matchesFolder;
    });

    return [...result].sort((a, b) => {
      if (sort === "alphabetical") {
        return a.title.localeCompare(b.title, "pl");
      }

      if (sort === "oldest") {
        return a.updatedAt.localeCompare(b.updatedAt);
      }

      return b.updatedAt.localeCompare(a.updatedAt);
    });
  }, [search, selectedFolder, sort]);

  const selectedFolderData = folders.find(
    (folder) => folder.id === selectedFolder,
  );

  const folderCounts = useMemo(
    () =>
      folders.map((folder) => ({
        ...folder,
        count: articles.filter((article) => article.folderId === folder.id)
          .length,
      })),
    [],
  );

  const getFolder = (folderId: string) =>
    folders.find((folder) => folder.id === folderId);

  const handleClearFilters = () => {
    setSearch("");
    setSelectedFolder("all");
  };

  const hasActiveFilters = search.trim().length > 0 || selectedFolder !== "all";

  return (
    <main className="w-full space-y-7 py-5 sm:py-6 lg:py-7">
      {/* Articles */}
      <section className="min-w-0 space-y-4">
        {/* Search and filters */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          {/* Search */}
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Szukaj artykułów w tym workspace..."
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

          {/* Searchable folder selector */}
          <Popover open={folderPickerOpen} onOpenChange={setFolderPickerOpen}>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                aria-expanded={folderPickerOpen}
                className="h-10 w-full justify-between gap-2 rounded-lg border-border/70 bg-background px-3 text-[13px] font-normal hover:bg-muted/40 sm:w-[210px]"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Folder className="size-4 shrink-0 text-muted-foreground" />

                  <span className="truncate">
                    {selectedFolderData?.name ?? "Wszystkie foldery"}
                  </span>
                </span>

                <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
              </Button>
            </PopoverTrigger>

            <PopoverContent align="start" className="w-[240px] rounded-xl p-1">
              <Command>
                <CommandInput
                  placeholder="Szukaj folderu..."
                  className="h-9 text-[13px]"
                />

                <CommandList>
                  <CommandEmpty className="py-5 text-xs text-muted-foreground">
                    Nie znaleziono folderu.
                  </CommandEmpty>

                  <CommandGroup>
                    <CommandItem
                      value="Wszystkie foldery"
                      onSelect={() => {
                        setSelectedFolder("all");
                        setFolderPickerOpen(false);
                      }}
                      className="gap-2.5 text-[13px]"
                    >
                      <Folder className="size-4 text-muted-foreground" />
                      <span className="flex-1">Wszystkie foldery</span>

                      {selectedFolder === "all" && (
                        <Check className="size-4 text-primary" />
                      )}
                    </CommandItem>

                    {folderCounts.map((folder) => (
                      <CommandItem
                        key={folder.id}
                        value={folder.name}
                        onSelect={() => {
                          setSelectedFolder(folder.id);
                          setFolderPickerOpen(false);
                        }}
                        className="gap-2.5 text-[13px]"
                      >
                        <span
                          className={`size-2 shrink-0 rounded-full ${folder.color}`}
                        />

                        <span className="min-w-0 flex-1 truncate">
                          {folder.name}
                        </span>

                        <span className="text-[11px] tabular-nums text-muted-foreground">
                          {folder.count}
                        </span>

                        {selectedFolder === folder.id && (
                          <Check className="size-4 text-primary" />
                        )}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>

          {/* Sorting */}
          <div className="relative shrink-0 sm:w-[210px]">
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOption)}
              aria-label="Sortowanie artykułów"
              className="h-10 w-full appearance-none rounded-lg border border-border/70 bg-background py-0 pl-3 pr-9 text-[13px] text-foreground outline-none transition-colors hover:bg-muted/40 focus-visible:ring-1 focus-visible:ring-ring"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        {/* Active filters */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2">
            {selectedFolderData && (
              <Badge
                variant="secondary"
                className="h-6 gap-1.5 rounded-md px-2 text-[11px] font-normal"
              >
                <span
                  className={`size-1.5 rounded-full ${selectedFolderData.color}`}
                />
                {selectedFolderData.name}
                <button
                  type="button"
                  onClick={() => setSelectedFolder("all")}
                  aria-label="Usuń filtr folderu"
                  className="ml-0.5 rounded-sm text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3" />
                </button>
              </Badge>
            )}

            {search.trim() && (
              <Badge
                variant="secondary"
                className="h-6 gap-1.5 rounded-md px-2 text-[11px] font-normal"
              >
                Szukana fraza: {search.trim()}
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Usuń wyszukiwaną frazę"
                  className="ml-0.5 rounded-sm text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3" />
                </button>
              </Badge>
            )}

            <button
              type="button"
              onClick={handleClearFilters}
              className="text-[11px] text-muted-foreground transition-colors hover:text-foreground"
            >
              Wyczyść wszystko
            </button>
          </div>
        )}

        {/* Article list */}
        <div className="overflow-hidden rounded-xl border border-border/70 bg-card">
          <div className="flex items-center justify-between border-b border-border/60 bg-muted/20 px-4 py-3">
            <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Artykuły
            </span>

            <span className="text-[11px] tabular-nums text-muted-foreground">
              {filteredArticles.length}{" "}
              {getArticleCountLabel(filteredArticles.length)}
            </span>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="divide-y divide-border/60">
              {filteredArticles.map((article) => {
                const folder = getFolder(article.folderId);

                return (
                  <button
                    key={article.id}
                    type="button"
                    className="group flex w-full min-w-0 items-center gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-muted/30 sm:px-5"
                  >
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-muted/30 text-muted-foreground transition-colors group-hover:bg-background group-hover:text-foreground">
                      <FileText className="size-[17px]" strokeWidth={1.7} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-medium text-foreground transition-colors group-hover:text-primary">
                        {article.title}
                      </p>

                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        {article.description}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                        {folder && (
                          <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                            <span
                              className={`size-1.5 rounded-full ${folder.color}`}
                            />
                            {folder.name}
                          </span>
                        )}

                        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                          <CalendarDays className="size-3" />
                          {article.updatedLabel}
                        </span>

                        <span className="hidden text-[11px] text-muted-foreground sm:inline">
                          {article.author}
                        </span>
                      </div>
                    </div>

                    <ChevronRight className="size-4 shrink-0 text-muted-foreground/50 transition-all group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex min-h-[260px] flex-col items-center justify-center px-5 text-center">
              <div className="mb-3 flex size-11 items-center justify-center rounded-xl border border-border/70 bg-muted/30 text-muted-foreground">
                <Search className="size-5" strokeWidth={1.6} />
              </div>

              <h3 className="text-sm font-medium text-foreground">
                Nie znaleziono artykułów
              </h3>

              <p className="mt-1 max-w-xs text-xs leading-5 text-muted-foreground">
                Zmień wyszukiwaną frazę lub wybierz inny folder.
              </p>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleClearFilters}
                className="mt-3 h-8 gap-1.5 text-xs"
              >
                <X className="size-3.5" />
                Wyczyść wyszukiwanie
              </Button>
            </div>
          )}

          {filteredArticles.length > 0 && (
            <div className="border-t border-border/60 bg-muted/10 px-4 py-3 sm:px-5">
              <p className="text-[11px] text-muted-foreground">
                Wyświetlono{" "}
                <span className="font-medium tabular-nums text-foreground">
                  {filteredArticles.length}
                </span>{" "}
                z{" "}
                <span className="font-medium tabular-nums text-foreground">
                  {articles.length}
                </span>{" "}
                artykułów
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default WorkspaceArticlesPage;
