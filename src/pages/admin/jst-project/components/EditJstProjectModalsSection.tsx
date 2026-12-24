/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import type { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { ConfirmDialog } from "../../../../components/shared/ConfirmDialog";
import { useToggleJstProjectStatus } from "../../../../hooks/jst-projects/actions/toggle-status";
import { useUpdateJstProjectDescription } from "../../../../hooks/jst-projects/actions/update-description";
import { useUpdateJstProjectName } from "../../../../hooks/jst-projects/actions/update-name";

import type { EditJstProjectModalType } from "../hooks/useEditJstProjectModal";

import { ChangeJstProjectVisibilityModal } from "../modals/ChangeJstProjectVisibilityModal";
import { EditJstProjectDescriptionModal } from "../modals/EditJstProjectDescriptionModal";
import { EditJstProjectNameModal } from "../modals/EditJstProjectNameModal";
import { EditJstProjectServiceUrlModal } from "../modals/EditJstProjectServiceUrlModal";

import { useDeleteJstProject } from "../../../../hooks/jst-projects/actions/delete";
import { useUpdateJstProjectServiceUrl } from "../../../../hooks/jst-projects/actions/update-service-url";
import type { UpdateJstProjectDescriptionPayload } from "../validation/update-description";
import type { UpdateJstProjectNamePayload } from "../validation/update-name";
import type { UpdateJstProjectServiceUrlPayload } from "../validation/update-service-url";

type JstProject = {
  id: string;
  name: string;
  description: string;
  serviceUrl: string;
  isPublic: boolean;
};

type Props = {
  type: EditJstProjectModalType;
  project: JstProject;
  onClose: () => void;
};

export const EditJstProjectModalsSection = ({
  type,
  project,
  onClose,
}: Props) => {
  const navigate = useNavigate();

  const { toggleJstProjectStatus, isToggleJstProjectPending } =
    useToggleJstProjectStatus();

  const { updateJstProjectName, isUpdateNamePending } =
    useUpdateJstProjectName();

  const { updateJstProjectDescription, isUpdateDescriptionPending } =
    useUpdateJstProjectDescription();

  const { updateJstProjectServiceUrl, isUpdateServiceUrlPending } =
    useUpdateJstProjectServiceUrl();

  const { deleteJstProject, isDeletePending } = useDeleteJstProject();

  const onUpdateName = async (payload: UpdateJstProjectNamePayload) => {
    try {
      await updateJstProjectName(project.id, payload);

      toast.success("Nazwa projektu została zaktualizowana.");
      onClose();
    } catch (error) {
      const { status } = error as AxiosError;

      if (status === 409) {
        toast.error("Projekt JST o tej nazwie już istnieje.", {
          description:
            "Wybierz inną nazwę. Każdy projekt JST musi mieć unikalną nazwę.",
        });
        return;
      }

      toast.error("Nie udało się zaktualizować nazwy projektu.");
    }
  };

  const onUpdateServiceUrl = async (
    payload: UpdateJstProjectServiceUrlPayload,
  ) => {
    try {
      await updateJstProjectServiceUrl(project.id, payload);

      toast.success("Adres strony lub systemu został zaktualizowany.");
      onClose();
    } catch {
      toast.error("Nie udało się zaktualizować adresu strony lub systemu.");
    }
  };

  const onUpdateDescription = async (
    payload: UpdateJstProjectDescriptionPayload,
  ) => {
    try {
      await updateJstProjectDescription(project.id, payload);

      toast.success("Opis projektu został zaktualizowany.");
      onClose();
    } catch {
      toast.error("Nie udało się zaktualizować opisu projektu.");
    }
  };

  const onToggleVisibility = async () => {
    try {
      await toggleJstProjectStatus(project.id);

      toast.success(
        project.isPublic
          ? "Projekt został ukryty."
          : "Projekt został opublikowany.",
      );

      onClose();
    } catch {
      toast.error("Nie udało się zmienić widoczności projektu.");
    }
  };

  const onDeleteProject = async () => {
    try {
      await deleteJstProject(project.id);

      onClose();
      navigate("/admin/jst-projects");

      toast.success("Projekt JST został usunięty.");
      return;
    } catch {
      toast.error("Nie udało się usunąć projektu JST.");
      return;
    }
  };

  if (!type) return null;

  switch (type) {
    case "name":
      return (
        <EditJstProjectNameModal
          open
          currentName={project.name}
          isPending={isUpdateNamePending}
          onClose={onClose}
          onSubmit={onUpdateName}
        />
      );

    case "serviceUrl":
      return (
        <EditJstProjectServiceUrlModal
          open
          serviceUrl={project.serviceUrl}
          isPending={isUpdateServiceUrlPending}
          onClose={onClose}
          onSave={onUpdateServiceUrl}
        />
      );

    case "description":
      return (
        <EditJstProjectDescriptionModal
          open
          description={project.description}
          isPending={isUpdateDescriptionPending}
          onClose={onClose}
          onSave={onUpdateDescription}
        />
      );

    case "visibility":
      return (
        <ChangeJstProjectVisibilityModal
          open
          isPublic={project.isPublic}
          projectName={project.name}
          isPending={isToggleJstProjectPending}
          onClose={onClose}
          onConfirm={onToggleVisibility}
        />
      );

    case "delete":
      return (
        <ConfirmDialog
          isOpen
          title="Usunąć projekt JST?"
          type="warning"
          onCancel={onClose}
          onConfirm={onDeleteProject}
          requireConfirmation
          isConfirmEnabled
          isLoading={isDeletePending}
        >
          Czy na pewno chcesz usunąć projekt:
          <br />
          <b>{project.name}</b>?
          <br />
          <br />
          Wraz z projektem zostaną usunięte również wszystkie przypisane do
          niego szkoły. Tej operacji nie można cofnąć.
        </ConfirmDialog>
      );

    default:
      return null;
  }
};
