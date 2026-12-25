import {
  CalendarDays,
  FilePenLine,
  FilePlus2,
  FileX2,
  History,
  Search,
  ShieldCheck,
  UserMinus,
  UserPlus,
  X,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ActivityCategory =
  | "articles"
  | "areas"
  | "labels"
  | "members"
  | "settings";

type ActivityAction =
  | "created"
  | "updated"
  | "deleted"
  | "added"
  | "removed"
  | "permissions_updated";

type CategoryFilter = "all" | ActivityCategory;
type SortOption = "newest" | "oldest";
type DateGroup = "today" | "yesterday" | "earlier";

interface WorkspaceActivity {
  id: string;
  category: ActivityCategory;
  action: ActivityAction;
  title: string;
  user: {
    name: string;
  };
  createdAt: string;
  dateGroup: DateGroup;
}

const activities: WorkspaceActivity[] = [
  {
    id: "1",
    category: "articles",
    action: "updated",
    title: "Konfiguracja konta użytkownika",
    user: { name: "Adam Huras" },
    createdAt: "10:42",
    dateGroup: "today",
  },
  {
    id: "2",
    category: "articles",
    action: "created",
    title: "Resetowanie hasła",
    user: { name: "Anna Kowalska" },
    createdAt: "09:18",
    dateGroup: "today",
  },
  {
    id: "3",
    category: "members",
    action: "added",
    title: "Michał Nowak",
    user: { name: "Adam Huras" },
    createdAt: "08:35",
    dateGroup: "today",
  },
  {
    id: "4",
    category: "labels",
    action: "created",
    title: "Wymaga aktualizacji",
    user: { name: "Anna Kowalska" },
    createdAt: "16:24",
    dateGroup: "yesterday",
  },
  {
    id: "5",
    category: "areas",
    action: "updated",
    title: "Procedury",
    user: { name: "Adam Huras" },
    createdAt: "14:10",
    dateGroup: "yesterday",
  },
  {
    id: "6",
    category: "members",
    action: "permissions_updated",
    title: "Michał Nowak",
    user: { name: "Adam Huras" },
    createdAt: "11:52",
    dateGroup: "yesterday",
  },
  {
    id: "7",
    category: "members",
    action: "removed",
    title: "Piotr Wiśniewski",
    user: { name: "Adam Huras" },
    createdAt: "10:15",
    dateGroup: "yesterday",
  },
  {
    id: "8",
    category: "settings",
    action: "updated",
    title: "Opis biblioteki",
    user: { name: "Anna Kowalska" },
    createdAt: "15:30",
    dateGroup: "earlier",
  },
  {
    id: "9",
    category: "areas",
    action: "created",
    title: "Dokumentacja",
    user: { name: "Michał Nowak" },
    createdAt: "12:45",
    dateGroup: "earlier",
  },
  {
    id: "10",
    category: "articles",
    action: "deleted",
    title: "Stara instrukcja logowania",
    user: { name: "Adam Huras" },
    createdAt: "09:20",
    dateGroup: "earlier",
  },
];

const categoryLabels: Record<ActivityCategory, string> = {
  articles: "Artykuły",
  areas: "Obszary",
  labels: "Etykiety",
  members: "Członkowie",
  settings: "Ustawienia",
};

const dateGroupLabels: Record<DateGroup, string> = {
  today: "Dzisiaj",
  yesterday: "Wczoraj",
  earlier: "Wcześniej",
};

const dateGroupOrder: DateGroup[] = ["today", "yesterday", "earlier"];

const activityStyles: Record<
  ActivityAction,
  { icon: LucideIcon; className: string }
> = {
  created: {
    icon: FilePlus2,
    className: "text-emerald-600 dark:text-emerald-400",
  },
  updated: {
    icon: FilePenLine,
    className: "text-blue-600 dark:text-blue-400",
  },
  deleted: {
    icon: FileX2,
    className: "text-rose-600 dark:text-rose-400",
  },
  added: {
    icon: UserPlus,
    className: "text-emerald-600 dark:text-emerald-400",
  },
  removed: {
    icon: UserMinus,
    className: "text-rose-600 dark:text-rose-400",
  },
  permissions_updated: {
    icon: ShieldCheck,
    className: "text-blue-600 dark:text-blue-400",
  },
};

const categoryActionLabels: Record<
  ActivityCategory,
  Partial<Record<ActivityAction, string>>
> = {
  articles: {
    created: "Dodano artykuł",
    updated: "Edytowano artykuł",
    deleted: "Usunięto artykuł",
  },
  areas: {
    created: "Dodano obszar",
    updated: "Edytowano obszar",
    deleted: "Usunięto obszar",
  },
  labels: {
    created: "Dodano etykietę",
    updated: "Edytowano etykietę",
    deleted: "Usunięto etykietę",
  },
  members: {
    added: "Dodano członka",
    removed: "Usunięto członka",
    permissions_updated: "Zmieniono uprawnienia członka",
  },
  settings: {
    updated: "Zmieniono ustawienia biblioteki",
  },
};

const getActivityLabel = (
  category: ActivityCategory,
  action: ActivityAction,
) => {
  return categoryActionLabels[category][action] ?? "Zmieniono element";
};

const sortActivities = (items: WorkspaceActivity[], sort: SortOption) => {
  return [...items].sort((a, b) => {
    const [aHours, aMinutes] = a.createdAt.split(":").map(Number);
    const [bHours, bMinutes] = b.createdAt.split(":").map(Number);

    const aTime = aHours * 60 + aMinutes;
    const bTime = bHours * 60 + bMinutes;

    return sort === "newest" ? bTime - aTime : aTime - bTime;
  });
};

const getActivityCountLabel = (count: number) => {
  if (count === 1) return "zdarzenie";
  if (count >= 2 && count <= 4) return "zdarzenia";
  return "zdarzeń";
};

export const Activity = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [sort, setSort] = useState<SortOption>("newest");

  const filteredActivities = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return activities.filter((activity) => {
      const activityLabel = getActivityLabel(
        activity.category,
        activity.action,
      );

      const matchesSearch =
        !normalizedSearch ||
        activity.title.toLowerCase().includes(normalizedSearch) ||
        activity.user.name.toLowerCase().includes(normalizedSearch) ||
        activityLabel.toLowerCase().includes(normalizedSearch);

      const matchesCategory =
        category === "all" || activity.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const groupedActivities = useMemo(() => {
    const groups = dateGroupOrder.map((group) => ({
      id: group,
      label: dateGroupLabels[group],
      items: sortActivities(
        filteredActivities.filter((activity) => activity.dateGroup === group),
        sort,
      ),
    }));

    return sort === "newest" ? groups : [...groups].reverse();
  }, [filteredActivities, sort]);

  const hasFilters = search.trim().length > 0 || category !== "all";

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
  };

  return (
    <main className="w-full space-y-6 py-5 sm:py-6 lg:py-7">
      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Szukaj aktywności..."
            className="h-10 rounded-lg border-border/70 bg-background pl-9 pr-9 text-[13px] shadow-none placeholder:text-muted-foreground/70 focus-visible:ring-1"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Wyczyść wyszukiwanie"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <div className="flex gap-2">
          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as CategoryFilter)
            }
            aria-label="Filtruj według kategorii"
            className="h-10 min-w-0 flex-1 rounded-lg border border-border/70 bg-background px-3 text-[13px] text-foreground outline-none transition-colors hover:bg-muted/30 focus-visible:ring-1 focus-visible:ring-ring sm:w-[160px] sm:flex-none"
          >
            <option value="all">Wszystkie zdarzenia</option>
            {Object.entries(categoryLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortOption)}
            aria-label="Sortowanie aktywności"
            className="h-10 min-w-0 flex-1 rounded-lg border border-border/70 bg-background px-3 text-[13px] text-foreground outline-none transition-colors hover:bg-muted/30 focus-visible:ring-1 focus-visible:ring-ring sm:w-[145px] sm:flex-none"
          >
            <option value="newest">Najnowsze</option>
            <option value="oldest">Najstarsze</option>
          </select>
        </div>
      </div>

      {/* Active filters */}
      {hasFilters && (
        <div className="flex flex-wrap items-center gap-2">
          {search.trim() && (
            <span className="inline-flex h-7 items-center gap-1.5 rounded-md border border-border/60 bg-muted/30 px-2.5 text-xs text-muted-foreground">
              <Search className="size-3" />
              {search.trim()}
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Usuń filtr wyszukiwania"
                className="ml-1 rounded-sm hover:text-foreground"
              >
                <X className="size-3" />
              </button>
            </span>
          )}

          {category !== "all" && (
            <span className="inline-flex h-7 items-center gap-1.5 rounded-md border border-border/60 bg-muted/30 px-2.5 text-xs text-muted-foreground">
              {categoryLabels[category]}
              <button
                type="button"
                onClick={() => setCategory("all")}
                aria-label="Usuń filtr kategorii"
                className="ml-1 rounded-sm hover:text-foreground"
              >
                <X className="size-3" />
              </button>
            </span>
          )}

          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
          >
            Wyczyść filtry
          </Button>
        </div>
      )}

      {/* Activity list */}
      <section className="overflow-hidden rounded-xl border border-border/70 bg-card">
        <div className="flex items-center justify-between gap-3 border-b border-border/60 bg-muted/20 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-background">
              <History className="size-4 text-muted-foreground" />
            </div>

            <div className="min-w-0">
              <h2 className="text-[13px] font-semibold text-foreground">
                Historia aktywności
              </h2>
              <p className="text-xs text-muted-foreground">
                Zmiany wprowadzone w bibliotece
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-md border border-border/60 bg-background px-2 py-1 text-xs tabular-nums text-muted-foreground">
            {filteredActivities.length}{" "}
            {getActivityCountLabel(filteredActivities.length)}
          </span>
        </div>

        {filteredActivities.length === 0 ? (
          <div className="flex min-h-[260px] flex-col items-center justify-center px-6 py-12 text-center">
            <div className="mb-4 flex size-11 items-center justify-center rounded-xl border border-border/60 bg-muted/30">
              <History className="size-5 text-muted-foreground" />
            </div>

            <h3 className="text-sm font-semibold text-foreground">
              Nie znaleziono aktywności
            </h3>

            <p className="mt-1 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              Zmień kryteria wyszukiwania lub usuń zastosowane filtry.
            </p>

            {hasFilters && (
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="mt-4 h-8 gap-2 text-xs"
              >
                <X className="size-3.5" />
                Wyczyść filtry
              </Button>
            )}
          </div>
        ) : (
          <>
            {groupedActivities.map((group) => {
              if (group.items.length === 0) return null;

              return (
                <div key={group.id}>
                  <div className="flex items-center gap-2 border-b border-border/50 bg-muted/10 px-4 py-2.5">
                    <CalendarDays className="size-3.5 text-muted-foreground" />

                    <h3 className="text-xs font-semibold text-muted-foreground">
                      {group.label}
                    </h3>

                    <span className="text-[11px] tabular-nums text-muted-foreground/70">
                      {group.items.length}
                    </span>
                  </div>

                  <div className="divide-y divide-border/40">
                    {group.items.map((activity) => {
                      const activityStyle = activityStyles[activity.action];

                      const ActivityIcon = activityStyle.icon;

                      return (
                        <div
                          key={activity.id}
                          className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-muted/30"
                        >
                          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-muted/20">
                            <ActivityIcon
                              className={`size-[17px] ${activityStyle.className}`}
                              strokeWidth={1.8}
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-[13px] font-semibold leading-5 text-foreground">
                              {getActivityLabel(
                                activity.category,
                                activity.action,
                              )}
                            </p>

                            <p className="mt-0.5 truncate text-[13px] text-muted-foreground">
                              {activity.title}
                            </p>

                            <p className="mt-1 text-xs text-muted-foreground/80">
                              Autor:{" "}
                              <span className="font-medium text-foreground/80">
                                {activity.user.name}
                              </span>
                            </p>
                          </div>

                          <time className="shrink-0 self-start pt-0.5 text-xs tabular-nums text-muted-foreground">
                            {activity.createdAt}
                          </time>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            <div className="flex items-center justify-between gap-3 border-t border-border/60 bg-muted/10 px-4 py-3">
              <span className="text-xs text-muted-foreground">
                Wyświetlono{" "}
                <span className="font-medium tabular-nums text-foreground">
                  {filteredActivities.length}
                </span>{" "}
                z{" "}
                <span className="font-medium tabular-nums text-foreground">
                  {activities.length}
                </span>{" "}
                zdarzeń
              </span>

              {hasFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  Wyczyść filtry
                </button>
              )}
            </div>
          </>
        )}
      </section>
    </main>
  );
};
