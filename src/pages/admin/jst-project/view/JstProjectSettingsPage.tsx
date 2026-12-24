/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import {
  ExternalLink,
  Eye,
  EyeOff,
  LoaderCircle,
  Pencil,
  Trash2,
} from "lucide-react";
import { useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";

import { useFindJstProjectQuery } from "../../../../hooks/jst-projects/queries/use-jst-projects.queries";
import { SettingsCard } from "../../../app/settings/components/SettingsCard";
import { SettingsRow } from "../../../app/settings/components/SettingsRow";
import { EditJstProjectModalsSection } from "../components/EditJstProjectModalsSection";
import { Header } from "../components/Header";
import { useEditJstProjectModal } from "../hooks/useEditJstProjectModal";

type SectionProps = {
  title: string;
  children: React.ReactNode;
};

function ProjectSection({ title, children }: SectionProps) {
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

export const JstProjectSettingsPage = () => {
  const { projectId } = useParams();

  const editModal = useEditJstProjectModal();
  const { data, isLoading, isError, refetch } =
    useFindJstProjectQuery(projectId);

  const handleEditName = () => {
    editModal.openName();
  };

  const handleEditServiceUrl = () => {
    editModal.openServiceUrl();
  };

  const handleEditDescription = () => {
    editModal.openDescription();
  };

  const handleToggleVisibility = () => {
    editModal.openVisibilityChange();
  };

  const handleDeleteProject = () => {
    editModal.openDelete();
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <LoaderCircle className="size-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
        <h2 className="text-sm font-semibold">
          Nie udało się wczytać projektu
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Projekt nie istnieje lub wystąpił błąd podczas pobierania danych.
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-4"
          onClick={() => refetch()}
        >
          Spróbuj ponownie
        </Button>
      </div>
    );
  }

  return (
    <>
      <main className="min-h-screen text-foreground">
        <div className="w-full min-w-0">
          <Header
            projectId={projectId ?? ""}
            projectName={data.name}
            activeTab="settings"
          />

          {/* Basic information */}

          <ProjectSection title="Informacje podstawowe">
            <SettingsRow
              title="Nazwa projektu"
              description={data.name}
              right={<EditAction onClick={handleEditName} />}
            />

            <SettingsDivider />

            <SettingsRow
              title="Adres strony / serwisu"
              description={
                <a
                  href={data.serviceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex max-w-full items-center gap-1.5 text-primary transition-colors hover:underline"
                >
                  <span className="break-all">{data.serviceUrl}</span>
                  <ExternalLink className="size-3.5 shrink-0" />
                </a>
              }
              right={<EditAction onClick={handleEditServiceUrl} />}
            />

            <SettingsDivider />

            <SettingsRow
              title="Opis projektu"
              description={data.description || "Brak opisu projektu."}
              right={<EditAction onClick={handleEditDescription} />}
            />
          </ProjectSection>

          {/* Visibility */}

          <ProjectSection title="Widoczność projektu">
            <SettingsRow
              title="Status publikacji"
              description={
                <div className="flex items-center gap-2">
                  {data.isPublic ? (
                    <>
                      <Eye className="size-4 text-emerald-600" />
                      <span className="text-sm text-foreground">
                        Projekt publiczny
                      </span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="size-4 text-muted-foreground" />
                      <span className="text-sm text-foreground">
                        Projekt niepubliczny
                      </span>
                    </>
                  )}
                </div>
              }
              right={
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleToggleVisibility}
                  className="h-8 shrink-0 gap-2 px-3"
                >
                  {data.isPublic ? (
                    <EyeOff className="size-3.5" />
                  ) : (
                    <Eye className="size-3.5" />
                  )}

                  {data.isPublic ? "Ukryj projekt" : "Opublikuj projekt"}
                </Button>
              }
            />
          </ProjectSection>

          {/* Project information */}

          <ProjectSection title="Informacje o projekcie">
            <SettingsRow
              title="Identyfikator projektu"
              description={<span className="font-mono text-xs">{data.id}</span>}
            />

            <SettingsDivider />

            <SettingsRow
              title="Data utworzenia"
              description={new Date(data.createdAt).toLocaleDateString(
                "pl-PL",
                {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                },
              )}
            />
          </ProjectSection>

          {/* Danger zone */}

          <section className="mb-8">
            <div className="mb-3">
              <h2 className="text-sm font-medium text-destructive">
                Strefa niebezpieczna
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
                      Usuń projekt JST
                    </p>

                    <p className="mt-1 max-w-xl text-xs leading-relaxed text-muted-foreground">
                      Projekt „{data.name}” zostanie trwale usunięty. Operacja
                      może również wpłynąć na dane powiązane z projektem.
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
                  onClick={handleDeleteProject}
                >
                  <Trash2 className="size-3.5" />
                  Usuń projekt
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>

      <EditJstProjectModalsSection
        type={editModal.type}
        project={data}
        onClose={editModal.close}
      />
    </>
  );
};
