/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { ArrowUpRight, BookOpen, Plus, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { faqIconMap } from "../../../../constants/faq-icos";
import { useFindFaqsQuery } from "../../../../hooks/faqs/queries/use-faqs-queries";
import FaqModalsSection from "../../../admin/faqs/components/FaqModalsSection";
import { useFaqModal } from "../../../admin/faqs/hooks/useAddFaqModal";

type FaqStatus = "PUBLIC" | "UNPUBLIC";

interface IFaq {
  id: string;
  title: string;
  description: string;
  status: FaqStatus;
  iconKey: string;
  questionsCount: number;
}

const getFaqIcon = (iconKey: string) =>
  faqIconMap[iconKey] ?? faqIconMap.CircleHelp;

const getSectionsLabel = (count: number) => {
  if (count === 1) return "sekcja";
  if (count >= 2 && count <= 4) return "sekcje";
  return "sekcji";
};

export const UserFaqsPage = () => {
  const { data: faqsData = [], isLoading, isError } = useFindFaqsQuery();

  const [search, setSearch] = useState("");

  const faqModal = useFaqModal();

  const publicFaqs = useMemo(
    () => (faqsData as IFaq[]).filter((faq) => faq.status === "PUBLIC"),
    [faqsData],
  );

  const filteredFaqs = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("pl");

    if (!query) return publicFaqs;

    return publicFaqs.filter((faq) => {
      const searchableText = [faq.title, faq.description]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase("pl");

      return searchableText.includes(query);
    });
  }, [publicFaqs, search]);

  const hasActiveSearch = search.trim().length > 0;

  const clearSearch = () => setSearch("");

  return (
    <main className="mx-auto w-full  animate-fade-in space-y-8">
      <FaqModalsSection
        isOpen={faqModal.isOpen}
        onClose={faqModal.close}
        type={faqModal.type}
      />

      {/* Header */}
      {/* Header */}
      <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8.5 shrink-0 items-center justify-center rounded-lg border border-primary/10 bg-primary/5 text-primary">
              <BookOpen
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.7}
              />
            </div>

            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              Sekcje pytań i odpowiedzi
            </h1>
          </div>

          <p className="max-w-xl text-[13px] leading-5 text-muted-foreground">
            Znajdź odpowiedzi na najczęściej zadawane pytania.
          </p>
        </div>

        <Button
          onClick={faqModal.openAddFaq}
          className="h-9 shrink-0 gap-2 rounded-lg px-3.5 text-[13px] font-medium transition-colors motion-reduce:transition-none"
        >
          <Plus className="size-4" />
          Dodaj FAQ
        </Button>
      </header>

      <section className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-[400px]">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-[17px] -translate-y-1/2 text-muted-foreground/70" />

            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Szukaj sekcji lub zagadnienia..."
              aria-label="Szukaj sekcji FAQ"
              className="
                h-11 rounded-xl border-border/70 bg-card
                pl-10 pr-10 text-[13px] shadow-sm
                transition-all duration-200
                placeholder:text-muted-foreground/60
                hover:border-border
                focus-visible:border-primary/50
                focus-visible:ring-2 focus-visible:ring-primary/10
              "
            />

            {hasActiveSearch && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Wyczyść wyszukiwanie"
                className="
                  absolute right-2.5 top-1/2 flex size-7
                  -translate-y-1/2 items-center justify-center
                  rounded-lg text-muted-foreground
                  transition-colors hover:bg-muted hover:text-foreground
                "
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-xs tabular-nums text-muted-foreground">
              {isLoading ? (
                "Ładowanie sekcji..."
              ) : isError ? (
                "Nie udało się pobrać danych"
              ) : (
                <>
                  <span className="font-semibold text-foreground">
                    {filteredFaqs.length}
                  </span>{" "}
                  {getSectionsLabel(filteredFaqs.length)}
                  {hasActiveSearch && (
                    <span className="ml-1.5 text-muted-foreground/60">
                      · Wyniki wyszukiwania
                    </span>
                  )}
                </>
              )}
            </span>

            {hasActiveSearch && (
              <button
                type="button"
                onClick={clearSearch}
                className="
                  text-xs font-medium text-muted-foreground
                  transition-colors hover:text-foreground
                "
              >
                Wyczyść
              </button>
            )}
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="
                  min-h-[148px] animate-pulse rounded-2xl
                  border border-border/60 bg-card p-5
                "
              >
                <div className="flex items-start gap-4">
                  <div className="size-12 shrink-0 rounded-xl bg-muted" />

                  <div className="flex-1 space-y-3 pt-1">
                    <div className="h-4 w-2/3 rounded-md bg-muted" />
                    <div className="h-3 w-full rounded-md bg-muted" />
                    <div className="h-3 w-4/5 rounded-md bg-muted" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div
            className="
              flex min-h-[240px] flex-col items-center justify-center
              rounded-2xl border border-dashed border-border/70
              bg-muted/10 px-6 py-10 text-center
            "
          >
            <div
              className="
                mb-4 flex size-12 items-center justify-center
                rounded-xl border border-border/70 bg-card
                text-muted-foreground
              "
            >
              <BookOpen className="size-5" strokeWidth={1.7} />
            </div>

            <h2 className="text-sm font-semibold tracking-tight">
              Nie udało się pobrać sekcji FAQ
            </h2>

            <p className="mt-1.5 max-w-xs text-xs leading-5 text-muted-foreground">
              Wystąpił problem podczas pobierania materiałów. Spróbuj ponownie
              za chwilę.
            </p>
          </div>
        ) : filteredFaqs.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredFaqs.map((faq) => {
              const Icon = getFaqIcon(faq.iconKey);

              return (
                <Link
                  key={faq.id}
                  to={`/faqs/${faq.id}`}
                  className="
                    group relative flex min-h-[148px] flex-col
                    overflow-hidden rounded-2xl border
                    border-border/70 bg-card p-5
                    transition-all duration-200
                    hover:border-primary/30
                    hover:bg-accent/15
                    hover:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.12)]
                    focus-visible:outline-none
                    focus-visible:ring-2 focus-visible:ring-primary/40
                    focus-visible:ring-offset-2
                  "
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="
                        flex size-12 shrink-0 items-center justify-center
                        rounded-xl border border-primary/10
                        bg-primary/10 text-primary
                        transition-colors duration-200
                        group-hover:border-primary/20
                        group-hover:bg-primary/15
                      "
                    >
                      <Icon className="size-[23px]" strokeWidth={1.7} />
                    </div>

                    <div className="min-w-0 flex-1 pt-0.5">
                      <h2
                        className="
                          line-clamp-2 text-[14px] font-semibold
                          leading-[1.45] tracking-[-0.015em]
                          text-foreground transition-colors
                          group-hover:text-primary
                        "
                      >
                        {faq.title}
                      </h2>

                      <p
                        className="
                          mt-2 line-clamp-3 text-[12px]
                          leading-[1.65] text-muted-foreground
                        "
                      >
                        {faq.description || "Brak opisu tej sekcji."}
                      </p>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-end pt-3">
                    <span
                      className="
                        flex size-7 items-center justify-center
                        rounded-lg text-muted-foreground/50
                        transition-all duration-200
                        group-hover:translate-x-0.5
                        group-hover:bg-primary/10
                        group-hover:text-primary
                      "
                    >
                      <ArrowUpRight className="size-4" strokeWidth={1.8} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div
            className="
              flex min-h-[240px] flex-col items-center justify-center
              rounded-2xl border border-dashed border-border/70
              bg-muted/10 px-6 py-10 text-center
            "
          >
            <div
              className="
                mb-4 flex size-12 items-center justify-center
                rounded-xl border border-border/70 bg-card
                text-muted-foreground
              "
            >
              <Search className="size-5" strokeWidth={1.7} />
            </div>

            <h2 className="text-sm font-semibold tracking-tight">
              {hasActiveSearch
                ? "Nie znaleziono pasujących sekcji"
                : "Brak dostępnych sekcji FAQ"}
            </h2>

            <p className="mt-1.5 max-w-xs text-xs leading-5 text-muted-foreground">
              {hasActiveSearch
                ? "Spróbuj użyć innej frazy lub sprawdź wpisany tekst."
                : "Aktualnie nie opublikowano żadnych materiałów."}
            </p>

            {hasActiveSearch && (
              <button
                type="button"
                onClick={clearSearch}
                className="
                  mt-4 rounded-lg px-3 py-1.5 text-xs
                  font-medium text-foreground
                  transition-colors hover:bg-muted
                "
              >
                Wyczyść wyszukiwanie
              </button>
            )}
          </div>
        )}
      </section>
    </main>
  );
};
