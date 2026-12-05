/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import {
  ArrowLeft,
  CircleHelp,
  FileQuestion,
  MoreHorizontal,
  Pencil,
  Search,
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

import { faqIconMap } from "../../../../constants/faq-icos";
import { useFindItemsByFaqIdQuery } from "../../../../hooks/faq-questions/queries/use-faq-items-queries";
import { useFindOneByIdQuery } from "../../../../hooks/faqs/queries/use-faqs-queries";

import { EditFaqModalsSection } from "../../../admin/faq/components/EditFaqModalsSection";
import { FaqQuestionModalsSection } from "../../../admin/faq/components/FaqQuestionModalsSection";
import { useEditFaqModal } from "../../../admin/faq/hooks/useEditFaqModal";
import { useFaqQuestionModal } from "../../../admin/faq/hooks/useFaqQuestionModal";

import { SettingsCard } from "../../../app/settings/components/SettingsCard";
import { SettingsRow } from "../../../app/settings/components/SettingsRow";

interface IFaqQuestion {
  id: string;
  faqId: string;
  question: string;
  answer: string;
  createdBy: string;
  createdAt: string;
}

type FaqStatus = "PUBLIC" | "UNPUBLIC";

interface IFaq {
  id: string;
  title: string;
  description: string;
  status: FaqStatus;
  iconKey: string;
  questionsCount: number;
  createdAt: string;
  createdBy: {
    id: string;
    name: string;
    surname: string;
    email: string;
  };
}

type SectionProps = {
  title: string;
  children: React.ReactNode;
};

function FaqSection({ title, children }: SectionProps) {
  return (
    <section className="mb-8">
      <h2 className="mb-3 text-sm font-medium">{title}</h2>
      <SettingsCard>{children}</SettingsCard>
    </section>
  );
}

function EditAction({ onClick }: { onClick?: () => void }) {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={onClick}
      className="h-8 shrink-0 gap-2 px-3"
    >
      <Pencil className="size-3.5" />
      Edytuj
    </Button>
  );
}

function SettingsDivider() {
  return <div className="mx-6 h-px bg-border" />;
}

function getQuestionsLabel(count: number) {
  if (count === 1) return "pytanie";
  if (count >= 2 && count <= 4) return "pytania";
  return "pytań";
}

export const UserFaqSettingsPage = () => {
  const navigate = useNavigate();
  const { faqId } = useParams();

  const editFaqModal = useEditFaqModal();
  const faqQuestionModal = useFaqQuestionModal();

  const [selectedQuestion, setSelectedQuestion] = useState<IFaqQuestion | null>(
    null,
  );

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

  const handleCloseQuestionModal = () => {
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
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="size-3.5" />
          Powrót
        </Button>
      </main>
    );
  }

  const data: IFaq = faqData;
  const faqQuestions: IFaqQuestion[] = questions;

  const Icon = faqIconMap[data.iconKey as keyof typeof faqIconMap] ?? Search;

  return (
    <>
      <main className="min-h-screen text-foreground">
        <div className="w-full min-w-0">
          {/* Header and navigation */}

          <header className="mb-8 flex flex-col gap-4 border-b border-border pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="shrink-0 gap-2"
                aria-label="Wróć do poprzedniej strony"
                onClick={() => navigate(-1)}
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
                <span aria-hidden="true">/</span>
                <span className="font-medium text-foreground">Ustawienia</span>
              </nav>
            </div>
          </header>

          {/* Page title */}

          <div className="mb-10">
            <h1 className="text-2xl font-semibold tracking-tight">
              Ustawienia sekcji FAQ
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Zarządzaj informacjami, widocznością i zawartością sekcji FAQ.
            </p>
          </div>

          {/* Basic information */}

          <FaqSection title="Informacje podstawowe">
            <SettingsRow
              title="Nazwa sekcji"
              description={data.title}
              right={<EditAction onClick={editFaqModal.openTitle} />}
            />

            <SettingsDivider />

            <SettingsRow
              title="Opis sekcji"
              description={data.description || "Brak opisu sekcji."}
              right={<EditAction onClick={editFaqModal.openDescription} />}
            />

            <SettingsDivider />

            <SettingsRow
              title="Ikona"
              description={
                <div className="mt-3 flex size-11 items-center justify-center rounded-lg border border-border bg-background/90">
                  <Icon className="size-5 text-foreground" />
                </div>
              }
              right={<EditAction onClick={editFaqModal.openIcon} />}
            />
          </FaqSection>

          {/* Questions */}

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
                  className="h-8 shrink-0 gap-1.5 self-start"
                >
                  <span className="text-base leading-none">+</span>
                  Dodaj pytanie
                </Button>
              </div>

              <SettingsDivider />

              {faqQuestions.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <CircleHelp className="mx-auto size-8 text-muted-foreground/50" />

                  <p className="mt-3 text-sm font-medium">
                    Brak pytań w tej sekcji
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    Dodaj pierwsze pytanie, aby rozpocząć konfigurację sekcji
                    FAQ.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {faqQuestions.map((item, index) => (
                    <div
                      key={item.id}
                      className="group flex items-start gap-4 px-6 py-5"
                    >
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-medium tabular-nums text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-medium">{item.question}</h3>

                        <p className="mt-2 line-clamp-2 whitespace-pre-wrap text-[13px] leading-relaxed text-muted-foreground">
                          {item.answer}
                        </p>
                      </div>

                      {/* Question actions */}

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="
                              size-8 shrink-0 rounded-lg text-muted-foreground
                              transition-colors hover:bg-muted hover:text-foreground
                              sm:opacity-0 sm:group-hover:opacity-100
                              sm:focus-visible:opacity-100
                            "
                            aria-label={`Więcej opcji: ${item.question}`}
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent
                          align="end"
                          sideOffset={8}
                          className="w-48"
                        >
                          <DropdownMenuItem
                            onSelect={() => handleEditQuestion(item)}
                            className="cursor-pointer"
                          >
                            <Pencil className="mr-2 size-4" />
                            Edytuj
                          </DropdownMenuItem>

                          <DropdownMenuSeparator />

                          <DropdownMenuItem
                            onSelect={() => handleDeleteQuestion(item)}
                            className="cursor-pointer text-destructive focus:text-destructive"
                          >
                            <Trash2 className="mr-2 size-4" />
                            Usuń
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

          {/* Danger zone */}

          <section className="mb-8">
            <div className="mb-3">
              <h2 className="text-sm font-medium text-destructive">
                Usuwanie sekcji
              </h2>
            </div>

            <div className="overflow-hidden rounded-xl border border-destructive/20 bg-destructive/[0.02]">
              <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-destructive/15 bg-destructive/5">
                    <Trash2 className="size-4 text-destructive" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground">
                      Usuń sekcję FAQ
                    </p>

                    <p className="mt-1 max-w-xl text-xs leading-relaxed text-muted-foreground">
                      Sekcja „{data.title}” oraz wszystkie przypisane do niej
                      pytania i odpowiedzi zostaną trwale usunięte.
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="
                    shrink-0 gap-2 border-destructive/30 text-destructive
                    hover:border-destructive/50 hover:bg-destructive/5
                    hover:text-destructive
                  "
                  onClick={editFaqModal.openDelete}
                >
                  <Trash2 className="size-3.5" />
                  Usuń sekcję
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* FAQ settings modals */}

      <EditFaqModalsSection
        faq={faqData}
        onClose={editFaqModal.close}
        type={editFaqModal.type}
      />

      {/* Question modals */}

      <FaqQuestionModalsSection
        faqId={faqId}
        question={selectedQuestion ?? undefined}
        onClose={handleCloseQuestionModal}
        type={faqQuestionModal.type}
      />
    </>
  );
};
