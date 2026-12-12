import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  BriefcaseBusiness,
  Crown,
  Folder,
  Grid2X2,
  List,
  Plus,
  Rocket,
} from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { useFindWorkspacesQuery } from "../../../../hooks/workspaces/queries/use-workspace.queries";

interface UserCollection {
  id: string;
  name: string;
  description: string;
  labelColor: string;
  iconKey: string;
  articlesCount: number;
  owner: {
    name: string;
    surname: string;
  } | null;
  createdAt?: string;
}

type ViewMode = "grid" | "list";

const workspaceIconMap: Record<string, LucideIcon> = {
  Rocket,
  BookOpen,
  BriefcaseBusiness,
  Folder,
};

const getWorkspaceIcon = (iconKey: string): LucideIcon => {
  return workspaceIconMap[iconKey] ?? Folder;
};

const getIconBackground = (color: string) => {
  return `${color}1A`;
};

const formatArticlesCount = (count: number) => {
  if (count === 0) return "Brak artykułów";
  if (count === 1) return "1 artykuł";

  if (
    count % 10 >= 2 &&
    count % 10 <= 4 &&
    !(count % 100 >= 12 && count % 100 <= 14)
  ) {
    return `${count} artykuły`;
  }

  return `${count} artykułów`;
};

const formatDate = (date?: string) => {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
};

interface UserCollectionsSectionProps {
  onCreateCollection?: () => void;
  onSelectCollection?: (collection: UserCollection) => void;
}

export const MyWorkspacesPage = ({
  onCreateCollection,
  onSelectCollection,
}: UserCollectionsSectionProps) => {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const navigate = useNavigate();

  const {
    data: workspaces = [],
    isLoading,
    isError,
  } = useFindWorkspacesQuery();

  const collections: UserCollection[] = workspaces;

  return (
    <section className="space-y-5">
      {/* HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">
            Moje kolekcje
          </h2>
          <p className="max-w-xl text-[13px] leading-[1.7] text-muted-foreground mt-1">
            Organizuj artykuły w prywatne kolekcje.
          </p>
        </div>

        <Button
          onClick={() => navigate("/workspaces/new")}
          className="h-9 shrink-0 rounded-lg"
        >
          <Plus className="mr-2 size-4" />
          Nowa kolekcja
        </Button>
      </div>

      {/* TOOLBAR */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center rounded-lg border bg-muted/40 p-0.5">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            aria-pressed={viewMode === "grid"}
            className={cn(
              "inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors",
              viewMode === "grid"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Grid2X2 className="size-3.5" />
            Karty
          </button>

          <button
            type="button"
            onClick={() => setViewMode("list")}
            aria-pressed={viewMode === "list"}
            className={cn(
              "inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors",
              viewMode === "list"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <List className="size-3.5" />
            Lista
          </button>
        </div>

        {!isLoading && !isError && (
          <span className="text-xs text-muted-foreground">
            {collections.length}{" "}
            {collections.length === 1 ? "kolekcja" : "kolekcji"}
          </span>
        )}
      </div>

      {/* CONTENT */}
      {isLoading ? (
        <div className="flex items-center justify-center rounded-xl border border-dashed px-6 py-14">
          <p className="text-sm text-muted-foreground">Ładowanie kolekcji...</p>
        </div>
      ) : isError ? (
        <div className="flex items-center justify-center rounded-xl border border-dashed px-6 py-14">
          <p className="text-sm text-destructive">
            Nie udało się pobrać kolekcji.
          </p>
        </div>
      ) : collections.length > 0 ? (
        viewMode === "grid" ? (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {collections.map((collection) => (
              <CollectionCard
                key={collection.id}
                collection={collection}
                onClick={() => onSelectCollection?.(collection)}
              />
            ))}
          </div>
        ) : (
          <CollectionTable
            collections={collections}
            onSelectCollection={onSelectCollection}
          />
        )
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-14 text-center">
          <Folder className="mb-3 size-8 text-muted-foreground/50" />
          <p className="text-sm font-medium">Brak kolekcji</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Utwórz pierwszą kolekcję, aby uporządkować swoje artykuły.
          </p>
        </div>
      )}
    </section>
  );
};

/* GRID CARD */

interface CollectionCardProps {
  collection: UserCollection;
  onClick: () => void;
}

const CollectionCard = ({ collection, onClick }: CollectionCardProps) => {
  const Icon = getWorkspaceIcon(collection.iconKey);

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group flex min-h-[132px] w-full min-w-0 flex-col gap-3 rounded-xl border border-border/80 bg-card p-4 text-left transition-colors",
        "hover:border-border hover:bg-muted/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div
          className="flex size-9 shrink-0 items-center justify-center rounded-lg"
          style={{
            backgroundColor: getIconBackground(collection.labelColor),
          }}
        >
          <Icon
            className="size-[18px]"
            style={{ color: collection.labelColor }}
          />
        </div>

        <div className="min-w-0 flex-1">
          <span className="truncate text-sm font-medium">
            {collection.name}
          </span>

          <p className="mt-0.5 text-xs text-muted-foreground">
            {formatArticlesCount(collection.articlesCount)}
          </p>
        </div>
      </div>

      <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
        {collection.description}
      </p>

      <div className="mt-auto flex min-h-4 items-center justify-end gap-1.5">
        <Crown className="size-3 text-muted-foreground/70" />
        <span className="truncate text-[11px] text-muted-foreground">
          {collection.owner
            ? `${collection.owner.name} ${collection.owner.surname}`
            : "—"}
        </span>
      </div>
    </button>
  );
};

/* TABLE VIEW */

interface CollectionTableProps {
  collections: UserCollection[];
  onSelectCollection?: (collection: UserCollection) => void;
}

const CollectionTable = ({
  collections,
  onSelectCollection,
}: CollectionTableProps) => {
  return (
    <div className="overflow-hidden rounded-xl border border-border/80 bg-card">
      <div className="overflow-x-auto">
        <div className="min-w-[600px]">
          {/* TABLE HEADER */}
          <div className="grid grid-cols-[minmax(280px,1fr)_140px_180px] items-center gap-4 border-b border-border/70 bg-muted/20 px-4 py-2.5 text-[11px] font-medium text-muted-foreground">
            <span>Kolekcja</span>
            <span>Artykuły</span>
            <span>Właściciel</span>
          </div>

          {/* TABLE ROWS */}
          <div className="divide-y divide-border/60">
            {collections.map((collection) => {
              const Icon = getWorkspaceIcon(collection.iconKey);

              return (
                <button
                  key={collection.id}
                  type="button"
                  onClick={() => onSelectCollection?.(collection)}
                  className={cn(
                    "group grid w-full grid-cols-[minmax(280px,1fr)_140px_180px] items-center gap-4 px-4 py-2.5 text-left transition-colors",
                    "hover:bg-muted/30 focus-visible:bg-muted/30 focus-visible:outline-none",
                  )}
                >
                  {/* COLLECTION */}
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="flex size-8 shrink-0 items-center justify-center rounded-md"
                      style={{
                        backgroundColor: getIconBackground(
                          collection.labelColor,
                        ),
                      }}
                    >
                      <Icon
                        className="size-4"
                        style={{ color: collection.labelColor }}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className="truncate text-xs font-semibold text-foreground">
                        {collection.name}
                      </span>

                      <p className="truncate text-[11px] text-muted-foreground">
                        {collection.description}
                      </p>
                    </div>
                  </div>

                  {/* ARTICLES */}
                  <span className="text-xs text-muted-foreground">
                    {formatArticlesCount(collection.articlesCount)}
                  </span>

                  {/* OWNER */}
                  <span className="truncate text-xs text-muted-foreground">
                    {collection.owner
                      ? `${collection.owner.name} ${collection.owner.surname}`
                      : "—"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyWorkspacesPage;
