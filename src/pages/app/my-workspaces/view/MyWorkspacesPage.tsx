/** @copyright 2026 Adam Huras · @license Apache-2.0 */

import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  BriefcaseBusiness,
  Crown,
  Folder,
  FolderOpen,
  Grid2X2,
  List,
  Plus,
  Rocket,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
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
      <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8.5 shrink-0 items-center justify-center rounded-lg border border-primary/10 bg-primary/5 text-primary">
              <FolderOpen
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.7}
              />
            </div>

            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-semibold tracking-tight text-foreground">
                Moje kolekcje
              </h1>

              {!isLoading && !isError && (
                <span
                  className="inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-border bg-muted/50 px-1.5 text-[11px] font-medium tabular-nums text-muted-foreground"
                  aria-label={`Liczba kolekcji: ${collections.length}`}
                >
                  {collections.length}
                </span>
              )}
            </div>
          </div>

          <p className="max-w-xl text-[13px] leading-5 text-muted-foreground">
            Twoje prywatne kolekcje artykułów.
          </p>
        </div>

        <Button
          onClick={() => navigate("/workspaces/new")}
          className="h-9 shrink-0 gap-2 rounded-lg px-3.5 text-[13px] font-medium transition-colors motion-reduce:transition-none"
        >
          <Plus className="size-4" />
          Nowa kolekcja
        </Button>
      </header>

      {/* VIEW CONTROLS */}
      <div
        role="group"
        aria-label="Sposób wyświetlania kolekcji"
        className="flex w-fit items-center gap-1 rounded-xl border border-border bg-muted/40 p-1"
      >
        <button
          type="button"
          onClick={() => setViewMode("grid")}
          aria-label="Widok kart"
          aria-pressed={viewMode === "grid"}
          className={cn(
            "flex size-8 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary motion-reduce:transition-none",
            viewMode === "grid"
              ? "bg-card text-primary shadow-sm"
              : "text-muted-foreground hover:bg-card/60 hover:text-foreground",
          )}
        >
          <Grid2X2 aria-hidden="true" className="size-4" />
        </button>

        <button
          type="button"
          onClick={() => setViewMode("list")}
          aria-label="Widok listy"
          aria-pressed={viewMode === "list"}
          className={cn(
            "flex size-8 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary motion-reduce:transition-none",
            viewMode === "list"
              ? "bg-card text-primary shadow-sm"
              : "text-muted-foreground hover:bg-card/60 hover:text-foreground",
          )}
        >
          <List aria-hidden="true" className="size-4" />
        </button>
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
