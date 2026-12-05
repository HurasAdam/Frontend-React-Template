/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import type { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { ConfirmDialog } from "../../../../components/shared/ConfirmDialog";
import { useDeleteFaq } from "../../../../hooks/faqs/actions/delete";
import { useUpdateDescription } from "../../../../hooks/faqs/actions/update-description";
import { useUpdateIcon } from "../../../../hooks/faqs/actions/update-icon";
import { useUpdateStatus } from "../../../../hooks/faqs/actions/update-status";
import { useUpdateTitle } from "../../../../hooks/faqs/actions/update-title";
import type { EditFaqModalType } from "../hooks/useEditFaqModal";
import { ChangeFaqPublicationModal } from "../modals/ChangeFaqStatusModal";
import { EditFaqDescriptionModal } from "../modals/EditFaqDescriptionModal";
import { EditFaqIconModal } from "../modals/EditFaqIconModal";
import { EditFaqTitleModal } from "../modals/EditFaqTitleModal";

type Faq = {
  id: string;
  title: string;
  description: string;
  iconKey: string;
  status: "PUBLIC" | "UNPUBLIC";
};

type Props = {
  type: EditFaqModalType;
  faq: Faq;
  onClose: () => void;
};

export const EditFaqModalsSection = ({ type, faq, onClose }: Props) => {
  const navigate = useNavigate();
  const { updateTitle, isUpdateTitlePending } = useUpdateTitle();
  const { updateDescription, isUpdateDescriptionPending } =
    useUpdateDescription();
  const { updateIcon, isUpdateIconPending } = useUpdateIcon();
  const { updateStatus, isUpdateStatusPending } = useUpdateStatus();
  const { deleteFaq, isDeleteFaqPending } = useDeleteFaq();

  const onUpdateTitle = async (payload: { title: string }) => {
    try {
      await updateTitle(faq.id, payload);
      toast.success("Nazwa sekcji FAQ została zaktualizowana");
      onClose();
      return;
    } catch (error) {
      const { status } = error as AxiosError;

      if (status === 409) {
        toast.error("Wystąpił błąd", {
          description:
            "Wybrana nazwa jest już zajęta. Nazwa sekcji FAQ musi być unikalna.",
        });

        return;
      }
      if (status === 404) {
        onClose();
        toast.error("Wystąpił błąd", {
          description: "Nie znaleziono sekcji FAQ.",
        });
        onClose();
        return;
      }

      if (status === 403) {
        toast.error("Brak uprawnień", {
          description: "Nie masz uprawnień do edycji zawartości tej sekcji.",
        });
        onClose();
        return;
      }
      onClose();
      toast.error("Wystapił błąd", {
        description: "Wystąpił nieoczekiwany błąd. Spróbuj ponownie.",
      });
      return;
    }
  };

  const onUpdateDescription = async (payload: { description: string }) => {
    try {
      await updateDescription(faq.id, payload);
      toast.success("Opis sekcji FAQ został zaktualizowany");
      onClose();
    } catch {
      toast.error("Nie udało się zaktualizować opisu sekcji");
    }
  };

  const onUpdateIcon = async (payload: { iconKey: string }) => {
    try {
      await updateIcon(faq.id, payload);
      toast.success("Ikona sekcji FAQ została zaktualizowana");
      onClose();
    } catch {
      toast.error("Nie udało się zaktualizować ikony sekcji FAQ");
    }
  };

  const onUpdateStatus = async () => {
    try {
      await updateStatus(faq.id);
      toast.success("Status sekcji został zaktualizowany");
      onClose();
      return;
    } catch (error) {
      const { status } = error as AxiosError;

      if (status === 409) {
        toast.error("Nie można opublikować sekcji", {
          description:
            "Przed opublikowaniem dodaj przynajmniej jedno pytanie do tej sekcji FAQ.",
        });
        onClose();
        return;
      }

      toast.error("Nie udało się zaktualizować statusu sekcji");
      return;
    }
  };

  const onDeleteFaq = async () => {
    if (!faq) return;
    await deleteFaq(faq.id);
    onClose();
    navigate("/admin/faqs");
    toast.success("Sekcja została usunięta");
  };

  if (!type) return null;

  switch (type) {
    case "title":
      return (
        <EditFaqTitleModal
          open
          title={faq.title}
          isPending={isUpdateTitlePending}
          onClose={onClose}
          onSave={onUpdateTitle}
        />
      );

    case "description":
      return (
        <EditFaqDescriptionModal
          open
          description={faq.description}
          isPending={isUpdateDescriptionPending}
          onClose={onClose}
          onSave={onUpdateDescription}
        />
      );

    case "icon":
      return (
        <EditFaqIconModal
          open
          iconKey={faq.iconKey}
          isPending={isUpdateIconPending}
          onClose={onClose}
          onSave={onUpdateIcon}
        />
      );

    case "status":
      return (
        <ChangeFaqPublicationModal
          open
          status={faq.status}
          faqTitle={faq.title}
          isPending={isUpdateStatusPending}
          onClose={onClose}
          onConfirm={onUpdateStatus}
        />
      );

    case "delete":
      return (
        <ConfirmDialog
          isOpen
          title="Usunąć sekcję FAQ?"
          type="warning"
          onCancel={onClose}
          onConfirm={onDeleteFaq}
          requireConfirmation
          isConfirmEnabled
          isLoading={false}
        >
          Czy na pewno chcesz usunąć sekcję:
          <br />
          <b>{faq.title}</b>?
          <br />
          Wszystkie przypisane do niej pytania i odpowiedzi również zostaną
          usunięte. Tej operacji nie można cofnąć.
        </ConfirmDialog>
      );

    default:
      return null;
  }
};
