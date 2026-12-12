/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import {
  CircleHelp,
  ExternalLink,
  LockKeyhole,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Settings,
  Tags,
  Trash2,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

import { getUserLabelColor } from "../../../../constants/user-label-colors";
import { useFindMyLabelsQuery } from "../../../../hooks/user-labels/queries/use-user-labels.queries";
import UserLabelModalsSection from "../components/UserLabelModalsSection";
import { useUserLabelModal } from "../hooks/useUserLabelModal";
import type { UserLabel } from "../types";

export const UserLabelsPage = () => {
  const navigate = useNavigate();

  const { data: labels = [], isLoading, isError } = useFindMyLabelsQuery();

  const [search, setSearch] = useState("");

  const {
    type,
    selectedLabel,
    openAdd,
    openEdit,
    openDelete,
    openInfo,
    close,
  } = useUserLabelModal();

  const filteredLabels = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return labels.filter((label: UserLabel) =>
      label.name.toLowerCase().includes(normalizedSearch),
    );
  }, [labels, search]);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-[900px] space-y-8">
        {/* PAGE HEADER */}
        <h1 className="flex items-center gap-2 text-2xl font-semibold">
          <Settings size={24} className="text-muted-foreground" aria-hidden />
          <span>Ustawienia</span>
        </h1>

        {/* TABS */}
        <div className="border-b">
          <nav className="-mb-px flex gap-7" aria-label="Sekcje ustawień">
            <SettingsTabLink
              onClick={() => {
                navigate("/settings");
                window.scrollTo(0, 0);
              }}
              icon={<LockKeyhole className="size-4" />}
            >
              Konto
            </SettingsTabLink>

            <SettingsTabLink
              active
              onClick={() => {
                navigate("/settings/my-labels");
                window.scrollTo(0, 0);
              }}
              icon={<Tags className="size-4" />}
            >
              Etykiety
            </SettingsTabLink>
          </nav>
        </div>

        {/* LABELS HEADER */}
        <section>
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-semibold tracking-tight">
              Zarządzaj etykietami
            </h2>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={openInfo}
              className="h-8 shrink-0 rounded-lg px-2 text-xs text-muted-foreground"
            >
              <CircleHelp className="mr-2 size-4" />
              Jak działają etykiety?
            </Button>
          </div>
        </section>

        {/* LABELS ACTIONS */}
        <div className="flex w-full items-center justify-between gap-3">
          <div className="relative w-full sm:max-w-[240px]">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Szukaj etykiety..."
              className="h-9 rounded-lg pl-9"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Wyczyść wyszukiwanie"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          <Button onClick={openAdd} className="shrink-0 rounded-lg">
            <Plus className="mr-2 size-4" />
            Nowa etykieta
          </Button>
        </div>

        {/* LABELS LIST */}
        <section>
          <div className="overflow-hidden rounded-xl border bg-card">
            {/* TABLE HEADER */}
            <div className="hidden grid-cols-[minmax(0,1fr)_150px_40px] items-center gap-4 border-b bg-muted/30 px-5 py-3 text-xs font-medium text-muted-foreground sm:grid">
              <span>Etykieta</span>
              <span>Użycie</span>
              <span />
            </div>

            {/* LOADING */}
            {isLoading ? (
              <div className="flex items-center justify-center px-6 py-14">
                <p className="text-sm text-muted-foreground">
                  Ładowanie etykiet...
                </p>
              </div>
            ) : isError ? (
              /* ERROR */
              <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                <p className="text-sm font-medium">
                  Nie udało się pobrać etykiet
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Spróbuj ponownie później.
                </p>
              </div>
            ) : filteredLabels.length > 0 ? (
              /* ROWS */
              <div className="divide-y">
                {filteredLabels.map((label: UserLabel) => {
                  const selectedColor = getUserLabelColor(label.color);
                  const isInUse = label.articlesCount > 0;

                  return (
                    <div
                      key={label.id}
                      className="group grid grid-cols-[minmax(0,1fr)_auto_32px] items-center gap-3 px-4 py-3.5 transition-colors hover:bg-muted/30 sm:grid-cols-[minmax(0,1fr)_150px_40px] sm:gap-4 sm:px-5"
                    >
                      {/* LABEL */}
                      <div className="min-w-0">
                        <span
                          className={`inline-flex max-w-full items-center truncate rounded-md border px-2.5 py-1 text-xs font-medium ${selectedColor.className}`}
                        >
                          {label.name}
                        </span>
                      </div>

                      {/* USAGE */}
                      <div className="flex items-center">
                        <span
                          className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${
                            isInUse
                              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {isInUse ? "W użyciu" : "Nieużywana"}
                        </span>
                      </div>

                      {/* ACTIONS */}
                      <div className="flex justify-end">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-8 rounded-lg text-muted-foreground opacity-100 transition-colors hover:text-foreground sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                              aria-label={`Opcje etykiety ${label.name}`}
                            >
                              <MoreHorizontal className="size-4" />
                            </Button>
                          </DropdownMenuTrigger>

                          <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuItem onClick={() => openEdit(label)}>
                              <Pencil className="mr-2 size-4" />
                              Edytuj
                            </DropdownMenuItem>

                            <>
                              <DropdownMenuSeparator />

                              <DropdownMenuItem
                                onClick={() =>
                                  navigate(`/articles?userLabelId=${label.id}`)
                                }
                              >
                                <ExternalLink className="mr-2 size-4" />
                                Pokaż artykuły
                              </DropdownMenuItem>
                            </>

                            <DropdownMenuSeparator />

                            <DropdownMenuItem
                              onClick={() => openDelete(label)}
                              className="text-destructive focus:text-destructive"
                            >
                              <Trash2 className="mr-2 size-4" />
                              Usuń
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* EMPTY STATE */
              <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                <div className="mb-3 flex size-11 items-center justify-center rounded-full bg-muted">
                  <Search className="size-5 text-muted-foreground" />
                </div>

                <p className="text-sm font-medium">
                  {search
                    ? "Nie znaleziono etykiet"
                    : "Nie masz jeszcze żadnych etykiet"}
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  {search
                    ? "Spróbuj zmienić wyszukiwaną frazę."
                    : "Utwórz pierwszą etykietę, aby uporządkować artykuły."}
                </p>
              </div>
            )}
          </div>

          {!isLoading && !isError && (
            <p className="mt-4 text-xs text-muted-foreground">
              {filteredLabels.length} z {labels.length} etykiet
            </p>
          )}
        </section>
      </div>

      {/* MODALS */}
      <UserLabelModalsSection
        type={type}
        isOpen={type !== null}
        onClose={close}
        labels={labels}
        label={selectedLabel}
        onAdd={openAdd}
        onUpdate={openEdit}
        onDelete={openDelete}
        isPending={false}
      />
    </div>
  );
};

/* ================= UI ================= */

interface SettingsTabLinkProps {
  active?: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  children: React.ReactNode;
}

const SettingsTabLink = ({
  active = false,
  onClick,
  icon,
  children,
}: SettingsTabLinkProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-current={active ? "page" : undefined}
    className={`
      relative flex items-center gap-2 pb-3 text-sm font-medium
      transition-colors
      ${
        active
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground"
      }
    `}
  >
    {icon}
    {children}

    {active && (
      <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary" />
    )}
  </button>
);
