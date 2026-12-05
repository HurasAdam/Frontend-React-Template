/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import {
  ArrowLeft,
  Eye,
  EyeOff,
  FileQuestion,
  MessageSquareText,
  MoreHorizontal,
  Pencil,
  Plus,
  Settings,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useFindItemsByFaqIdQuery } from "../../../../hooks/faq-questions/queries/use-faq-items-queries";
import { useFindOneByIdQuery } from "../../../../hooks/faqs/queries/use-faqs-queries";

import { SettingsCard } from "../../../app/settings/components/SettingsCard";
import { FaqQuestionModalsSection } from "../components/FaqQuestionModalsSection";
import { useFaqQuestionModal } from "../hooks/useFaqQuestionModal";

interface IFaq {
  id: string;
  title: string;
  status: "PUBLIC" | "UNPUBLIC";
  questionsCount: number;
}

interface IFaqQuestion {
  id: string;
  faqId: string;
  question: string;
  answer: string;
  createdBy: string;
  createdAt: string;
}

function SettingsDivider() {
  return <div className="mx-6 h-px bg-border" />;
}

function getQuestionsLabel(count: number) {
  if (count === 1) return "pytanie";
  if (count >= 2 && count <= 4) return "pytania";
  return "pytań";
}

export const FaqQuestionsPage = () => {
  const faqQuestionModal = useFaqQuestionModal();
  const [selectedQuestion, setSelectedQuestion] = useState<IFaqQuestion | null>(
    null,
  );

  const navigate = useNavigate();
  const { faqId } = useParams();

  const {
    data: faqData,
    isLoading: isFaqLoading,
    isError: isFaqError,
  } = useFindOneByIdQuery(faqId);

  const {
    data: questions = [],
    isLoading: isQuestionsLoading,
    isError: isQuestionsError,
  } = useFindItemsByFaqIdQuery(faqId!);

  const isLoading = isFaqLoading || isQuestionsLoading;
  const isError = isFaqError || isQuestionsError;

  const handleEditQuestion = (question: IFaqQuestion) => {
    setSelectedQuestion(question);
    faqQuestionModal.openEdit();
  };

  const handleDeleteQuestion = (question: IFaqQuestion) => {
    setSelectedQuestion(question);
    faqQuestionModal.openDelete();
  };

  const handleCloseModal = () => {
    faqQuestionModal.close();
    setSelectedQuestion(null);
  };

  if (isLoading) {
    return (
      <main className="w-full space-y-8">
        <div className="h-10 w-full animate-pulse rounded-lg bg-muted/50" />

        <div className="space-y-3">
          <div className="h-7 w-64 animate-pulse rounded-md bg-muted/50" />
          <div className="h-4 w-96 max-w-full animate-pulse rounded-md bg-muted/50" />
        </div>

        <div className="h-48 animate-pulse rounded-xl bg-muted/50" />
      </main>
    );
  }

  if (isError || !faqData) {
    return (
      <main className="flex min-h-[400px] flex-col items-center justify-center text-center">
        <div className="flex size-12 items-center justify-center rounded-xl border border-border bg-muted/30">
          <FileQuestion className="size-5 text-muted-foreground" />
        </div>

        <h2 className="mt-4 text-base font-semibold">
          Nie udało się pobrać sekcji FAQ
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Sekcja nie istnieje lub wystąpił problem podczas pobierania danych.
        </p>

        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-4 gap-2"
          onClick={() => navigate("/admin/faqs")}
        >
          <ArrowLeft className="size-3.5" />
          Wróć do listy FAQ
        </Button>
      </main>
    );
  }

  const data: IFaq = faqData;
  const faqQuestions: IFaqQuestion[] = questions;

  return (
    <main className="min-h-screen text-foreground">
      <div className="w-full min-w-0">
        {/* Header */}

        <header className="mb-8 flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="shrink-0 gap-2"
              onClick={() => navigate("/admin/faqs")}
            >
              <ArrowLeft className="size-4" />
              Powrót
            </Button>

            <nav
              aria-label="Okruszki"
              className="flex min-w-0 flex-wrap items-center gap-2 text-xs text-muted-foreground"
            >
              <span>Pomoc techniczna</span>
              <span aria-hidden="true">/</span>
              <span>Sekcje FAQ</span>
              <span aria-hidden="true">/</span>
              <span className="break-words font-medium text-foreground">
                {data.title}
              </span>
            </nav>
          </div>

          <Button type="button" variant="outline" size="sm" className="gap-2">
            {data.status === "PUBLIC" ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}

            {data.status === "PUBLIC" ? "Ukryj FAQ" : "Opublikuj FAQ"}
          </Button>
        </header>

        {/* Page title */}

        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight">
            Zarządzanie sekcją FAQ
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Zarządzaj informacjami o sekcji oraz pytaniami i odpowiedziami
            dostępnymi dla pracowników.
          </p>
        </div>

        {/* Tabs */}

        <div className="mb-8 flex items-center gap-1 border-b border-border">
          <button
            type="button"
            onClick={() => navigate(`/admin/faqs/${faqId}/settings`)}
            className="relative flex items-center gap-2 px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <Settings className="size-3.5" />
            Ustawienia sekcji
          </button>

          <button
            type="button"
            onClick={() => navigate(`/admin/faqs/${faqId}/questions`)}
            aria-current="page"
            className="relative flex items-center gap-2 px-3 py-3 text-sm font-medium text-foreground"
          >
            <MessageSquareText className="size-3.5" />
            Pytania i odpowiedzi
            {faqQuestions.length === 0 ? (
              <span
                aria-label="Brak pytań"
                title="Brak pytań"
                className="size-1.5 shrink-0 animate-pulse rounded-full bg-amber-500"
              />
            ) : (
              <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-muted-foreground">
                {faqQuestions.length}
              </span>
            )}
            <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-foreground" />
          </button>
        </div>

        {/* Questions and answers */}

        <section className="mb-8">
          <h2 className="mb-3 text-sm font-medium">Pytania i odpowiedzi</h2>

          <SettingsCard>
            <div className="flex flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-sm font-medium">Zawartość sekcji FAQ</p>

                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Dodawaj pytania i przypisuj do nich odpowiedzi.
                </p>
              </div>

              <Button
                onClick={faqQuestionModal.openAdd}
                type="button"
                size="sm"
                className="h-8 shrink-0 gap-1.5"
              >
                <Plus className="size-3.5" />
                Dodaj pytanie
              </Button>
            </div>

            <SettingsDivider />

            {faqQuestions.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <FileQuestion className="mx-auto size-8 text-muted-foreground/50" />

                <p className="mt-3 text-sm font-medium">
                  Brak pytań w tej sekcji
                </p>

                <p className="mt-1 text-xs text-muted-foreground">
                  Dodaj pierwsze pytanie, aby rozpocząć konfigurację sekcji FAQ.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {faqQuestions.map((item, index) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-4 px-6 py-5"
                  >
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-medium tabular-nums text-muted-foreground">
                      {index + 1}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-medium">{item.question}</h3>

                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                        {item.answer}
                      </p>

                      <p className="mt-3 text-[11px] text-muted-foreground">
                        Dodano:{" "}
                        {new Date(item.createdAt).toLocaleDateString("pl-PL")}
                      </p>
                    </div>

                    {/* Question actions */}

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="size-8 shrink-0 rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                          aria-label={`Więcej opcji: ${item.question}`}
                        >
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        align="end"
                        sideOffset={8}
                        className="w-56 rounded-2xl border-border/70 bg-popover p-1.5 shadow-xl"
                      >
                        <div className="px-3 py-2">
                          <p className="text-xs font-semibold tracking-tight text-foreground">
                            Zarządzanie pytaniem
                          </p>
                          <p className="mt-0.5 text-[11px] text-muted-foreground">
                            Dostępne akcje
                          </p>
                        </div>

                        <DropdownMenuSeparator className="mx-1 bg-border/60" />

                        <DropdownMenuItem
                          onSelect={() => handleEditQuestion(item)}
                          className="my-1 cursor-pointer gap-0 rounded-xl px-2.5 py-2.5 focus:bg-muted/70"
                        >
                          <div className="mr-3 flex size-9 shrink-0 items-center justify-center rounded-xl border border-border/60 bg-muted/60">
                            <Pencil className="size-4 text-muted-foreground" />
                          </div>

                          <div className="min-w-0">
                            <p className="text-[13px] font-medium text-foreground">
                              Edytuj
                            </p>
                            <p className="mt-0.5 text-[11px] text-muted-foreground">
                              Zmień treść pytania i odpowiedzi
                            </p>
                          </div>
                        </DropdownMenuItem>

                        <DropdownMenuSeparator className="mx-1 my-1 bg-border/60" />

                        <DropdownMenuItem
                          onSelect={() => handleDeleteQuestion(item)}
                          className="cursor-pointer gap-0 rounded-xl px-2.5 py-2.5 text-destructive focus:bg-destructive/5 focus:text-destructive"
                        >
                          <div className="mr-3 flex size-9 shrink-0 items-center justify-center rounded-xl border border-destructive/10 bg-destructive/5">
                            <Trash2 className="size-4" />
                          </div>

                          <div className="min-w-0">
                            <p className="text-[13px] font-medium">Usuń</p>
                            <p className="mt-0.5 text-[11px] text-destructive/70">
                              Usuń to pytanie z sekcji FAQ
                            </p>
                          </div>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                ))}
              </div>
            )}

            <SettingsDivider />

            <div className="px-6 py-3">
              <p className="text-xs text-muted-foreground">
                W tej sekcji znajduje się {faqQuestions.length}{" "}
                {getQuestionsLabel(faqQuestions.length)}.
              </p>
            </div>
          </SettingsCard>
        </section>
      </div>

      <FaqQuestionModalsSection
        faqId={faqId}
        question={selectedQuestion ?? undefined}
        onClose={handleCloseModal}
        type={faqQuestionModal.type}
      />
    </main>
  );
};
