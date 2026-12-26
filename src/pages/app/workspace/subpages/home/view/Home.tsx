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
import { Link, useParams } from "react-router-dom";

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

import { useFindArticlesByWorkspaceQuery } from "../../../../../../hooks/workspace-articles/queries/use-workspace-articles.queries";

interface WorkspaceFolder {
  id: string;
  name: string;
  color: string;
}

interface WorkspaceArticleAuthor {
  id: string;
  name: string;
  surname: string;
}

interface WorkspaceArticle {
  id: string;
  title: string;
  workspaceId: string;
  label: string | null;
  createdBy: WorkspaceArticleAuthor | null;
  createdAt: string;
  folder: WorkspaceFolder | null;
}

interface WorkspaceArticleLabel {
  name: string;
  color: string;
  dotColor: string;
}

type SortOption = "recent" | "oldest" | "alphabetical";

const folderColors: Record<string, string> = {
  blue: "bg-blue-500",
  red: "bg-red-500",
  violet: "bg-violet-500",
  emerald: "bg-emerald-500",
  amber: "bg-amber-500",
  cyan: "bg-cyan-500",
  pink: "bg-pink-500",
  orange: "bg-orange-500",
};

const labels: Record<string, WorkspaceArticleLabel> = {
  important: {
    name: "Ważne",
    color: "text-amber-700 dark:text-amber-400",
    dotColor: "bg-amber-500",
  },
  popular: {
    name: "Popularne",
    color: "text-emerald-700 dark:text-emerald-400",
    dotColor: "bg-emerald-500",
  },
  verification: {
    name: "Do sprawdzenia",
    color: "text-blue-700 dark:text-blue-400",
    dotColor: "bg-blue-500",
  },
};

const sortOptions: {
  value: SortOption;
  label: string;
}[] = [
  { value: "recent", label: "Ostatnio dodane" },
  { value: "oldest", label: "Najdawniej dodane" },
  { value: "alphabetical", label: "Alfabetycznie" },
];

const getArticleCountLabel = (count: number) => {
  if (count === 1) return "artykuł";
  if (count >= 2 && count <= 4) return "artykuły";
  return "artykułów";
};

const getFolderColor = (color: string) => {
  return folderColors[color] ?? "bg-muted-foreground";
};

const getArticleLabel = (
  label: string | null,
): WorkspaceArticleLabel | null => {
  if (!label) return null;

  return (
    labels[label] ?? {
      name: label,
      color: "text-muted-foreground",
      dotColor: "bg-muted-foreground",
    }
  );
};

const formatArticleDate = (date: string) => {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Nieznana data";
  }

  return new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
};

export function WorkspaceArticlesPage() {
  const [search, setSearch] = useState("");
  const [selectedFolder, setSelectedFolder] = useState("all");
  const [sort, setSort] = useState<SortOption>("recent");
  const [folderPickerOpen, setFolderPickerOpen] = useState(false);

  const { id: workspaceId } = useParams<{ id: string }>();

  const { data, isPending, isError } =
    useFindArticlesByWorkspaceQuery(workspaceId);

  const articles: WorkspaceArticle[] = data ?? [];

  const folders = useMemo(() => {
    const foldersMap = new Map<string, WorkspaceFolder>();

    articles.forEach((article) => {
      if (article.folder) {
        foldersMap.set(article.folder.id, article.folder);
      }
    });

    return Array.from(foldersMap.values()).sort((a, b) =>
      a.name.localeCompare(b.name, "pl"),
    );
  }, [articles]);

  const folderCounts = useMemo(() => {
    const counts = new Map<string, number>();

    articles.forEach((article) => {
      if (article.folder) {
        counts.set(article.folder.id, (counts.get(article.folder.id) ?? 0) + 1);
      }
    });

    return folders.map((folder) => ({
      ...folder,
      count: counts.get(folder.id) ?? 0,
    }));
  }, [articles, folders]);

  const selectedFolderData = folders.find(
    (folder) => folder.id === selectedFolder,
  );

  const filteredArticles = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("pl");

    const result = articles.filter((article) => {
      const matchesSearch =
        !normalizedSearch ||
        article.title.toLocaleLowerCase("pl").includes(normalizedSearch);

      const matchesFolder =
        selectedFolder === "all" || article.folder?.id === selectedFolder;

      return matchesSearch && matchesFolder;
    });

    return [...result].sort((a, b) => {
      if (sort === "alphabetical") {
        return a.title.localeCompare(b.title, "pl");
      }

      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();

      if (sort === "oldest") {
        return dateA - dateB;
      }

      return dateB - dateA;
    });
  }, [articles, search, selectedFolder, sort]);

  const handleClearFilters = () => {
    setSearch("");
    setSelectedFolder("all");
  };

  const hasActiveFilters = search.trim().length > 0 || selectedFolder !== "all";

  return (
    <main className="w-full space-y-7 py-5 sm:py-6 lg:py-7">
      <section className="min-w-0 space-y-4">
        {/* Search and filters */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Szukaj artykułów w tej bibliotece..."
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

          {/* Area selector */}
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
                    {selectedFolderData?.name ?? "Wszystkie obszary"}
                  </span>
                </span>

                <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
              </Button>
            </PopoverTrigger>

            <PopoverContent align="start" className="w-[240px] rounded-xl p-1">
              <Command>
                <CommandInput
                  placeholder="Szukaj obszaru..."
                  className="h-9 text-[13px]"
                />

                <CommandList>
                  <CommandEmpty className="py-5 text-xs text-muted-foreground">
                    Nie znaleziono obszaru.
                  </CommandEmpty>

                  <CommandGroup>
                    <CommandItem
                      value="Wszystkie obszary"
                      onSelect={() => {
                        setSelectedFolder("all");
                        setFolderPickerOpen(false);
                      }}
                      className="gap-2.5 text-[13px]"
                    >
                      <Folder className="size-4 text-muted-foreground" />
                      <span className="flex-1">Wszystkie obszary</span>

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
                          className={`size-2 shrink-0 rounded-full ${getFolderColor(folder.color)}`}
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
                  className={`size-1.5 rounded-full ${getFolderColor(selectedFolderData.color)}`}
                />
                {selectedFolderData.name}

                <button
                  type="button"
                  onClick={() => setSelectedFolder("all")}
                  aria-label="Usuń filtr obszaru"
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

          {isPending ? (
            <div className="flex min-h-[260px] items-center justify-center">
              <span className="text-xs text-muted-foreground">
                Ładowanie artykułów...
              </span>
            </div>
          ) : isError ? (
            <div className="flex min-h-[260px] flex-col items-center justify-center px-5 text-center">
              <div className="mb-3 flex size-11 items-center justify-center rounded-xl border border-border/70 bg-muted/30 text-muted-foreground">
                <FileText className="size-5" strokeWidth={1.6} />
              </div>

              <h3 className="text-sm font-medium text-foreground">
                Nie udało się pobrać artykułów
              </h3>

              <p className="mt-1 max-w-xs text-xs leading-5 text-muted-foreground">
                Wystąpił problem podczas pobierania danych biblioteki. Spróbuj
                ponownie później.
              </p>
            </div>
          ) : filteredArticles.length > 0 ? (
            <div className="divide-y divide-border/60">
              {filteredArticles.map((article) => {
                const folder = article.folder;
                const label = getArticleLabel(article.label);

                const authorName = article.createdBy
                  ? `${article.createdBy.name} ${article.createdBy.surname}`
                  : null;

                return (
                  <Link
                    key={article.id}
                    to={`/workspace/${workspaceId}/articles/${article.id}`}
                    className="group flex w-full min-w-0 items-center gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-muted/30 sm:px-5"
                  >
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-muted/30 text-muted-foreground transition-colors group-hover:bg-background group-hover:text-foreground">
                      <FileText className="size-[17px]" strokeWidth={1.7} />
                    </div>

                    {/* Title, area, date and author */}
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-[13px] font-medium leading-5 text-foreground transition-colors group-hover:text-primary">
                        {article.title}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                        {folder && (
                          <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                            <span
                              className={`size-1.5 rounded-full ${getFolderColor(folder.color)}`}
                            />
                            {folder.name}
                          </span>
                        )}

                        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                          <CalendarDays className="size-3" />
                          {formatArticleDate(article.createdAt)}
                        </span>

                        {authorName && (
                          <span className="hidden text-[11px] text-muted-foreground sm:inline">
                            {authorName}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Label on the right */}
                    {label && (
                      <div className="hidden shrink-0 sm:block">
                        <Badge
                          variant="outline"
                          className="h-5 gap-1.5 rounded-md border-border/70 bg-muted/20 px-1.5 text-[10px] font-normal"
                        >
                          <span
                            className={`size-1.5 rounded-full ${label.dotColor}`}
                          />
                          <span className={label.color}>{label.name}</span>
                        </Badge>
                      </div>
                    )}

                    <ChevronRight className="size-4 shrink-0 text-muted-foreground/50 transition-all group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </Link>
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
                Zmień wyszukiwaną frazę lub wybierz inny obszar.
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

          {!isPending && !isError && filteredArticles.length > 0 && (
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
