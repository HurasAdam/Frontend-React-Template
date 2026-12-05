/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import {
  Eye,
  EyeOff,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  Trash2,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { faqIconMap } from "../../../../constants/faq-icos";
import { useFindFaqsQuery } from "../../../../hooks/faqs/queries/use-faqs-queries";
import { EditFaqModalsSection } from "../../faq/components/EditFaqModalsSection";
import { useEditFaqModal } from "../../faq/hooks/useEditFaqModal";
import FaqModalsSection from "../components/FaqModalsSection";
import { useFaqModal } from "../hooks/useAddFaqModal";

type FaqStatus = "PUBLIC" | "UNPUBLIC";

interface IFaq {
  id: string;
  title: string;
  status: FaqStatus;
  iconKey: string;
  questionsCount: number;
}

type FaqFilter = "ALL" | FaqStatus;

const getFaqIcon = (iconKey: string) =>
  faqIconMap[iconKey] ?? faqIconMap.CircleHelp ?? Search;

const getQuestionsLabel = (count: number) => {
  if (count === 1) return "pytanie";
  if (count >= 2 && count <= 4) return "pytania";
  return "pytań";
};

const filters: { label: string; value: FaqFilter }[] = [
  { label: "Wszystkie", value: "ALL" },
  { label: "Opublikowane", value: "PUBLIC" },
  { label: "Nieopublikowane", value: "UNPUBLIC" },
];

export const FaqsPage = () => {
  const { data: faqsData = [], isLoading } = useFindFaqsQuery();

  const [selectedFaq, setSelectedFaq] = useState();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FaqFilter>("ALL");

  const faqModal = useFaqModal();
  const editFaqModal = useEditFaqModal();

  const data: IFaq[] = faqsData;

  const filteredFaqs = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return data.filter((faq) => {
      const matchesFilter =
        activeFilter === "ALL" || faq.status === activeFilter;

      const matchesSearch =
        !normalizedQuery || faq.title.toLowerCase().includes(normalizedQuery);

      return matchesFilter && matchesSearch;
    });
  }, [data, searchQuery, activeFilter]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 || activeFilter !== "ALL";

  const clearFilters = () => {
    setSearchQuery("");
    setActiveFilter("ALL");
  };

  const openDelete = (faq) => {
    setSelectedFaq(faq);
    editFaqModal.openDelete();
  };

  const closeModal = () => {
    setSelectedFaq(null);
    editFaqModal.close();
  };

  const openToggleStatus = (faq) => {
    setSelectedFaq(faq);
    editFaqModal.openStatus();
  };

  return (
    <div className="mx-auto w-full space-y-8">
      <FaqModalsSection
        isOpen={faqModal.isOpen}
        onClose={faqModal.close}
        type={faqModal.type}
      />

      <EditFaqModalsSection
        faq={selectedFaq}
        onClose={closeModal}
        type={editFaqModal.type}
      />

      {/* Header */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-semibold tracking-tight">Sekcje FAQ</h1>

          <p className="text-sm text-muted-foreground">
            Zarządzaj sekcjami i ich zawartością.
          </p>
        </div>

        <Button
          onClick={faqModal.openAddFaq}
          className="h-9 gap-2 rounded-lg px-3.5"
        >
          <Plus className="size-4" />
          Dodaj FAQ
        </Button>
      </div>

      {/* Filters */}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-fit flex-wrap items-center gap-0.5 rounded-lg border border-border/60 bg-muted/30 p-1">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                activeFilter === filter.value
                  ? "bg-background text-foreground shadow-sm ring-1 ring-border/60"
                  : "text-muted-foreground hover:bg-background/60 hover:text-foreground",
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:max-w-[280px]">
          <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground/70" />

          <Input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Szukaj sekcji FAQ..."
            className="h-9 rounded-lg border-border/60 bg-background pl-9 text-xs shadow-none placeholder:text-muted-foreground/60 focus-visible:ring-1"
          />
        </div>
      </div>

      {/* Loading */}

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-[210px] animate-pulse rounded-2xl border border-border/60 bg-muted/20"
            />
          ))}
        </div>
      ) : filteredFaqs.length > 0 ? (
        /* FAQ cards */

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredFaqs.map((faq) => {
            const Icon = getFaqIcon(faq.iconKey);
            const isPublic = faq.status === "PUBLIC";

            return (
              <article
                key={faq.id}
                className="group relative flex min-h-[210px] flex-col overflow-hidden rounded-2xl border border-border/70 bg-card p-5 transition-all duration-300 hover:border-border hover:shadow-[0_8px_30px_-16px_rgba(0,0,0,0.22)] dark:hover:shadow-[0_8px_30px_-16px_rgba(0,0,0,0.6)]"
              >
                {/* Clickable card area */}

                <Link
                  to={`/admin/faqs/${faq.id}/settings`}
                  className="absolute inset-0 z-0 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                  aria-label={`Otwórz sekcję FAQ: ${faq.title}`}
                />

                {/* Card header */}

                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-muted/70 text-foreground/80 transition-colors group-hover:bg-muted">
                      <Icon className="size-[18px]" strokeWidth={1.7} />
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span
                        className={cn(
                          "size-1.5 rounded-full",
                          isPublic ? "bg-emerald-500" : "bg-amber-500",
                        )}
                      />

                      <span className="text-[11px] font-medium text-muted-foreground">
                        {isPublic ? "Opublikowane" : "Nieopublikowane"}
                      </span>
                    </div>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="relative z-20 size-8 rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        aria-label={`Więcej opcji dla FAQ: ${faq.title}`}
                      >
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                      align="end"
                      sideOffset={6}
                      className="w-48 rounded-xl border-border/70 p-1.5"
                    >
                      <DropdownMenuItem
                        onClick={() => openToggleStatus(faq)}
                        className="cursor-pointer gap-2.5 rounded-lg px-2.5 py-2 text-xs"
                      >
                        {isPublic ? (
                          <EyeOff className="size-3.5 text-muted-foreground" />
                        ) : (
                          <Eye className="size-3.5 text-muted-foreground" />
                        )}

                        {isPublic ? "Ukryj FAQ" : "Opublikuj FAQ"}
                      </DropdownMenuItem>

                      <DropdownMenuSeparator className="my-1" />

                      <DropdownMenuItem
                        onClick={() => openDelete(faq)}
                        className="cursor-pointer gap-2.5 rounded-lg px-2.5 py-2 text-xs text-destructive focus:bg-destructive/10 focus:text-destructive"
                      >
                        <Trash2 className="size-3.5" />
                        Usuń FAQ
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Card content */}

                <div className="relative z-10 mt-7 min-w-0 pointer-events-none">
                  <h3 className="truncate text-[17px] font-semibold tracking-[-0.035em] text-foreground">
                    {faq.title}
                  </h3>

                  <p className="mt-1 text-xs text-muted-foreground">
                    Sekcja bazy wiedzy
                  </p>
                </div>

                {/* Card footer */}

                <div className="relative z-10 mt-auto flex items-end justify-between border-t border-border/60 pt-4">
                  <div className="pointer-events-none space-y-1">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-semibold leading-none tracking-tight tabular-nums">
                        {faq.questionsCount}
                      </span>

                      <span className="text-xs text-muted-foreground">
                        {getQuestionsLabel(faq.questionsCount)}
                      </span>
                    </div>

                    {faq.questionsCount === 0 && (
                      <p className="text-[11px] text-amber-600 dark:text-amber-500">
                        Dodaj pierwsze pytanie
                      </p>
                    )}
                  </div>

                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="relative z-20 h-8 gap-2 rounded-lg border-border/70 bg-background px-3 text-xs font-medium shadow-none transition-colors hover:bg-muted"
                  >
                    <Link to={`/admin/faqs/${faq.id}/questions`}>
                      <Settings2 className="size-3.5" />
                      Konfiguruj
                    </Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* Empty state */

        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border/70 px-4 py-16 text-center">
          <div className="flex size-11 items-center justify-center rounded-xl border border-border/60 bg-muted/30">
            <Search className="size-[18px] text-muted-foreground" />
          </div>

          <h3 className="mt-4 text-sm font-semibold tracking-tight">
            Nie znaleziono sekcji FAQ
          </h3>

          <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
            {hasActiveFilters
              ? "Spróbuj zmienić wyszukiwaną frazę lub wybrany filtr."
              : "Nie dodano jeszcze żadnej sekcji FAQ."}
          </p>

          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearFilters}
              className="mt-4 h-8 rounded-lg text-xs"
            >
              Wyczyść filtry
            </Button>
          )}
        </div>
      )}
    </div>
  );
};
