/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { ArrowDownAZ, Boxes, Plus, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useFindAllFoldersByWorkspaceQuery } from "../../../../../../hooks/workspace-folders/queries/use-workspace-folders.queries";

import FolderListSection from "../components/FolderListSection";
import type { IFolderInfo } from "../hooks/useFolderModal";

type Props = {
  folderModal: {
    openDelete: (folder: IFolderInfo) => void;
    openEdit: (folder: IFolderInfo) => void;
    openAdd: () => void;
  };
};

type SortOption = "alphabetical" | "reverse";

export function Folders({ folderModal }: Props) {
  const { id: workspaceId } = useParams();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("alphabetical");

  const { data: folders = [], isLoading } =
    useFindAllFoldersByWorkspaceQuery(workspaceId);

  const filteredFolders = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase("pl");

    const result = folders.filter((folder) =>
      folder.name.toLocaleLowerCase("pl").includes(normalizedSearch),
    );

    return [...result].sort((a, b) => {
      const comparison = a.name.localeCompare(b.name, "pl");

      return sort === "alphabetical" ? comparison : -comparison;
    });
  }, [folders, search, sort]);

  return (
    <main className="w-full space-y-6 py-6 sm:py-7 lg:py-8">
      {/* Toolbar */}
      <section className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Szukaj obszarów..."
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
                aria-label="Sortowanie obszarów"
                className="h-10 w-full appearance-none rounded-lg border border-border/70 bg-background py-0 pl-9 pr-9 text-[13px] text-foreground outline-none transition-colors hover:bg-muted/40 focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="alphabetical">Alfabetycznie A–Z</option>
                <option value="reverse">Alfabetycznie Z–A</option>
              </select>

              <ArrowDownAZ className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            </div>

            <Button
              type="button"
              onClick={folderModal.openAdd}
              className="h-10 shrink-0 gap-2 rounded-lg px-3.5 text-[13px] font-medium shadow-none"
            >
              <Plus className="size-4" strokeWidth={2} />
              Dodaj obszar
            </Button>
          </div>
        </div>

        {/* List heading */}
        <div className="flex items-center justify-between border-b border-border/70 pb-3">
          <div className="flex items-center gap-2">
            <Boxes className="size-4 text-muted-foreground" />

            <span className="text-[13px] font-medium text-foreground">
              Wszystkie obszary
            </span>
          </div>

          <span className="text-xs tabular-nums text-muted-foreground">
            {filteredFolders.length} z {folders.length}
          </span>
        </div>

        {/* Areas */}
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-[68px] animate-pulse rounded-lg bg-muted/40"
              />
            ))}
          </div>
        ) : filteredFolders.length > 0 ? (
          <FolderListSection
            folders={filteredFolders}
            onAdd={folderModal.openAdd}
            onDelete={folderModal.openDelete}
            onEdit={folderModal.openEdit}
          />
        ) : (
          <div className="flex min-h-[220px] flex-col items-center justify-center px-5 text-center">
            <div className="mb-3 flex size-10 items-center justify-center rounded-xl border border-border/70 bg-muted/30 text-muted-foreground">
              <Search className="size-[18px]" strokeWidth={1.7} />
            </div>

            <h3 className="text-sm font-medium text-foreground">
              {search.trim()
                ? "Nie znaleziono obszarów"
                : "Nie masz jeszcze żadnych obszarów"}
            </h3>

            <p className="mt-1 max-w-xs text-xs leading-5 text-muted-foreground">
              {search.trim()
                ? "Spróbuj zmienić wyszukiwaną frazę."
                : "Utwórz pierwszy obszar, aby uporządkować artykuły biblioteki."}
            </p>

            {search.trim() ? (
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
            ) : (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={folderModal.openAdd}
                className="mt-3 h-8 gap-1.5 text-xs"
              >
                <Plus className="size-3.5" />
                Dodaj obszar
              </Button>
            )}
          </div>
        )}
      </section>
    </main>
  );
}

export default Folders;
