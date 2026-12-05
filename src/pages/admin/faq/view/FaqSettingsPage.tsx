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
  Pencil,
  Search,
  Settings,
  Trash2,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { faqIconMap } from "../../../../constants/faq-icos";
import { useFindOneByIdQuery } from "../../../../hooks/faqs/queries/use-faqs-queries";
import { SettingsCard } from "../../../app/settings/components/SettingsCard";
import { SettingsRow } from "../../../app/settings/components/SettingsRow";
import { EditFaqModalsSection } from "../components/EditFaqModalsSection";
import { useEditFaqModal } from "../hooks/useEditFaqModal";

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

function FaqSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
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

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

function getFaqStatus(status: FaqStatus) {
  switch (status) {
    case "PUBLIC":
      return {
        label: "Opublikowane",
        className:
          "border-emerald-500/30 bg-emerald-500/5 text-emerald-600 dark:text-emerald-400",
      };

    case "UNPUBLIC":
      return {
        label: "Nieopublikowane",
        className: "border-border bg-muted/50 text-muted-foreground",
      };
  }
}

export const FaqSettingsPage = () => {
  const editFaqModal = useEditFaqModal();
  const navigate = useNavigate();
  const { faqId } = useParams();

  const { data: faqData, isLoading, isError } = useFindOneByIdQuery(faqId);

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
  const status = getFaqStatus(data.status);
  const Icon = faqIconMap[data.iconKey as keyof typeof faqIconMap] ?? Search;

  const creatorName = [data.createdBy.name, data.createdBy.surname]
    .filter(Boolean)
    .join(" ");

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

          <Button
            onClick={editFaqModal.openStatus}
            type="button"
            variant="outline"
            size="sm"
            className="gap-2"
          >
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
            aria-current="page"
            className="relative flex items-center gap-2 px-3 py-3 text-sm font-medium text-foreground"
          >
            <Settings className="size-3.5" />
            Ustawienia sekcji
            <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-foreground" />
          </button>

          <button
            type="button"
            onClick={() => navigate(`/admin/faqs/${faqId}/questions`)}
            className="relative flex items-center gap-2 px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <MessageSquareText className="size-3.5" />
            Pytania i odpowiedzi
            {data.questionsCount === 0 ? (
              <span
                aria-label="Brak pytań"
                title="Brak pytań"
                className="size-1.5 shrink-0 animate-pulse rounded-full bg-amber-500"
              />
            ) : (
              <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-muted-foreground">
                {data.questionsCount}
              </span>
            )}
          </button>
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
          ></SettingsRow>
        </FaqSection>

        {/* Publication */}

        <FaqSection title="Publikacja">
          <SettingsRow
            title="Status publikacji"
            description="Dostępność sekcji FAQ dla pracowników."
            right={
              <div className="flex shrink-0 flex-col items-end gap-2.5">
                <div
                  className={`flex items-center gap-1.5 text-sm font-medium ${
                    data.status === "PUBLIC"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-muted-foreground"
                  }`}
                >
                  {data.status === "PUBLIC" ? (
                    <Eye className="size-3.5" />
                  ) : (
                    <EyeOff className="size-3.5" />
                  )}

                  {status.label}
                </div>

                <button
                  type="button"
                  onClick={editFaqModal.openStatus}
                  className="
            text-xs text-muted-foreground underline-offset-4
            transition-colors hover:text-foreground hover:underline
          "
                >
                  Zmień status
                </button>
              </div>
            }
          />

          <SettingsDivider />

          <SettingsRow
            title="Liczba pytań"
            description="Łączna liczba pytań przypisanych do tej sekcji."
            right={
              <span className="text-sm font-medium tabular-nums">
                {data.questionsCount}
              </span>
            }
          />
        </FaqSection>

        {/* Section information */}

        <FaqSection title="Informacje o sekcji">
          <SettingsRow
            title="Utworzono"
            description="Data utworzenia sekcji FAQ"
            right={
              <span className="text-right text-xs text-muted-foreground">
                {formatDate(data.createdAt)}
              </span>
            }
          />

          <SettingsDivider />

          <SettingsRow
            title="Autor"
            description={data.createdBy.email}
            right={
              <span className="text-right text-xs text-muted-foreground">
                {creatorName || data.createdBy.email}
              </span>
            }
          />
        </FaqSection>

        {/* Danger Zone */}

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
                className="shrink-0 gap-2 border-destructive/30 text-destructive hover:border-destructive/50 hover:bg-destructive/5 hover:text-destructive"
                onClick={editFaqModal.openDelete}
              >
                <Trash2 className="size-3.5" />
                Usuń sekcję
              </Button>
            </div>
          </div>
        </section>
      </div>
      <EditFaqModalsSection
        faq={faqData}
        onClose={editFaqModal.close}
        type={editFaqModal.type}
      />
    </main>
  );
};
