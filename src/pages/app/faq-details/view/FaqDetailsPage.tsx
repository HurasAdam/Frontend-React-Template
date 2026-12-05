/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  CircleHelp,
  Loader2,
  Plus,
  Settings2,
} from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";

import { faqIconOptions } from "../../../../constants/faq-icos";
import { useFindOneByIdQuery } from "../../../../hooks/faqs/queries/use-faqs-queries";
import { FaqQuestionModalsSection } from "../../../admin/faq/components/FaqQuestionModalsSection";
import { useFaqQuestionModal } from "../../../admin/faq/hooks/useFaqQuestionModal";

export const FaqDetailsPage = () => {
  const { faqId } = useParams();
  const { data: faqData, isLoading, isError } = useFindOneByIdQuery(faqId);

  const faqQuestionModal = useFaqQuestionModal();

  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  const toggleQuestion = (questionId: string) => {
    setExpandedQuestion((current) =>
      current === questionId ? null : questionId,
    );
  };

  const handleCloseModal = () => {
    faqQuestionModal.close();
  };

  const FaqIcon =
    faqIconOptions.find((option) => option.name === faqData?.iconKey)?.icon ??
    BookOpen;

  const questions = faqData?.questions ?? [];
  const questionsCount = questions.length;

  const getQuestionLabel = (count: number) => {
    if (count === 1) return "pytanie";
    if (count >= 2 && count <= 4) return "pytania";
    return "pytań";
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <Loader2 className="size-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (isError || !faqData) {
    return (
      <main className="animate-fade-in space-y-6">
        <Link
          to="/faqs"
          className="
            inline-flex items-center gap-2
            text-sm font-medium text-muted-foreground
            transition-colors hover:text-foreground
          "
        >
          <ArrowLeft className="size-4" strokeWidth={1.8} />
          Wszystkie sekcje FAQ
        </Link>

        <div className="py-12 text-center">
          <CircleHelp
            className="mx-auto mb-3 size-8 text-muted-foreground/60"
            strokeWidth={1.5}
          />
          <h2 className="text-sm font-semibold">
            Nie udało się załadować sekcji FAQ
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Spróbuj ponownie później.
          </p>
        </div>
      </main>
    );
  }

  return (
    <>
      <main className="animate-fade-in space-y-9">
        {/* Header */}
        <header className="space-y-6">
          <Link
            to="/faqs"
            className="
              inline-flex items-center gap-2
              text-sm font-medium text-muted-foreground
              transition-colors hover:text-foreground
            "
          >
            <ArrowLeft className="size-4" strokeWidth={1.8} />
            Wszystkie sekcje FAQ
          </Link>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 items-start gap-4">
              <div
                className="
                  flex size-12 shrink-0 items-center justify-center
                  rounded-xl border border-primary/10
                  bg-primary/10 text-primary
                "
              >
                <FaqIcon className="size-[23px]" strokeWidth={1.7} />
              </div>

              <div className="min-w-0 space-y-2 pt-0.5">
                <h1 className="text-[22px] font-semibold tracking-[-0.035em] sm:text-2xl">
                  {faqData.title}
                </h1>

                {faqData.description && (
                  <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                    {faqData.description}
                  </p>
                )}
              </div>
            </div>

            <Button
              asChild
              type="button"
              variant="outline"
              size="sm"
              className="h-9 shrink-0 gap-2 self-start"
            >
              <Link to={`/faqs/${faqId}/settings`}>
                <Settings2 className="size-4" strokeWidth={1.8} />
                Ustawienia sekcji
              </Link>
            </Button>
          </div>
        </header>

        {/* Questions */}
        <section className="space-y-5">
          <div className="flex flex-col gap-3 border-b border-border/70 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="text-[15px] font-semibold tracking-tight">
                  Pytania i odpowiedzi
                </h2>
                <span className="text-[12px] tabular-nums text-muted-foreground">
                  <span className="font-medium text-muted-foreground">
                    {questionsCount}
                  </span>{" "}
                </span>
              </div>
              <p className="text-[13px] text-muted-foreground">
                Wybierz pytanie, aby wyświetlić odpowiedź.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-4">
              <Button
                type="button"
                size="sm"
                className="h-8 shrink-0 gap-1.5"
                onClick={faqQuestionModal.openAdd}
              >
                <Plus className="size-3.5" />
                Dodaj pytanie
              </Button>
            </div>
          </div>

          {questions.length > 0 ? (
            <div className="space-y-2.5">
              {questions.map((item, index) => {
                const isExpanded = expandedQuestion === item.id;

                return (
                  <article
                    key={item.id}
                    className={`
                      overflow-hidden rounded-xl border
                      transition-colors duration-200
                      ${
                        isExpanded
                          ? "border-primary/20 bg-card"
                          : "border-border/80 bg-card hover:border-border"
                      }
                    `}
                  >
                    <button
                      type="button"
                      onClick={() => toggleQuestion(item.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`faq-answer-${item.id}`}
                      className="
                        flex w-full items-center gap-3.5
                        px-4 py-4 text-left
                        transition-colors
                        focus-visible:outline-none
                        focus-visible:ring-2 focus-visible:ring-primary/40
                        focus-visible:ring-inset
                      "
                    >
                      <span
                        className={`
                          flex size-8 shrink-0 items-center justify-center
                          rounded-lg border
                          text-[11px] font-medium tabular-nums
                          transition-colors
                          ${
                            isExpanded
                              ? "border-primary/20 bg-primary/[0.06] text-primary"
                              : "border-border/70 bg-muted/40 text-muted-foreground"
                          }
                        `}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span
                        className={`
                          min-w-0 flex-1 text-sm font-medium
                          leading-relaxed tracking-[-0.01em]
                          transition-colors
                          ${isExpanded ? "text-primary" : "text-foreground"}
                        `}
                      >
                        {item.question}
                      </span>

                      <ChevronDown
                        className={`
                          size-[18px] shrink-0 text-muted-foreground/70
                          transition-transform duration-200
                          ${isExpanded ? "rotate-180 text-primary" : ""}
                        `}
                        strokeWidth={1.8}
                      />
                    </button>

                    {isExpanded && (
                      <div
                        id={`faq-answer-${item.id}`}
                        className="animate-fade-in px-4 pb-5"
                      >
                        <div className="ml-[46px] border-t border-border/70 pt-4">
                          <p className="max-w-3xl text-[13px] leading-7 text-foreground/80">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-border/80 bg-card py-10 text-center">
              <CircleHelp
                className="mx-auto mb-3 size-7 text-muted-foreground/60"
                strokeWidth={1.5}
              />
              <p className="text-[13px] font-medium text-foreground">
                Brak pytań w tej sekcji
              </p>
              <p className="mt-1 text-[13px] text-muted-foreground">
                Pytania i odpowiedzi pojawią się tutaj po ich dodaniu.
              </p>
            </div>
          )}
        </section>

        {/* Help footer */}
        <footer
          className="
            flex items-start gap-3 rounded-xl
            border border-border/80 bg-card p-4
          "
        >
          <CircleHelp
            className="mt-0.5 size-[18px] shrink-0 text-muted-foreground"
            strokeWidth={1.8}
          />

          <div className="space-y-1">
            <p className="text-[13px] font-medium text-foreground">
              Nie znalazłeś odpowiedzi?
            </p>
            <p className="text-[13px] leading-relaxed text-muted-foreground">
              Skontaktuj się z pomocą techniczną, aby uzyskać dodatkowe
              informacje.
            </p>
          </div>
        </footer>
      </main>

      <FaqQuestionModalsSection
        faqId={faqId!}
        onClose={handleCloseModal}
        type={faqQuestionModal.type}
      />
    </>
  );
};
