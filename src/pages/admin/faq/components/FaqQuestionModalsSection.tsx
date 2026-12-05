/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { toast } from "sonner";
import { ConfirmDialog } from "../../../../components/shared/ConfirmDialog";
import { useAddFaqQuestion } from "../../../../hooks/faq-questions/actions/add";
import { useDeleteFaqQuestion } from "../../../../hooks/faq-questions/actions/delete";
import { useUpdateFaqQuestion } from "../../../../hooks/faq-questions/actions/update";

import type { FaqQuestionModalType } from "../hooks/useFaqQuestionModal";

import type { AxiosError } from "axios";
import { AddFaqQuestionModal } from "../modals/AddFaqQuestionModal";
import { EditFaqQuestionModal } from "../modals/EditFaqQuestionModal";

type FaqQuestion = {
  id: string;
  question: string;
  answer: string;
};

type AddFaqQuestionPayload = {
  question: string;
  answer: string;
};

type UpdateFaqQuestionPayload = {
  question: string;
  answer: string;
};

type Props = {
  type: FaqQuestionModalType;
  faqId: string;
  question?: FaqQuestion;
  onClose: () => void;
};

export const FaqQuestionModalsSection = ({
  type,
  faqId,
  question,
  onClose,
}: Props) => {
  const { addFaqQuestion, isAddFaqQuestionPending } = useAddFaqQuestion();

  const { updateFaqQuestion, isUpdateFaqQuestionPending } =
    useUpdateFaqQuestion();

  const { deleteFaqQuestion, isFaqQuestionDeletePending } =
    useDeleteFaqQuestion();

  const onAddQuestion = async (payload: AddFaqQuestionPayload) => {
    await addFaqQuestion(faqId, payload);
    onClose();
  };

  const onUpdateQuestion = async (payload: UpdateFaqQuestionPayload) => {
    if (!question) return;

    try {
      await updateFaqQuestion(faqId, question.id, payload);
      toast.success("Pytanie zostało zaktualizowane");
      onClose();
      return;
    } catch (error) {
      const { status } = error as AxiosError;

      if (status === 403) {
        toast.error("Brak uprawnień", {
          description: "Nie masz uprawnień do edycji zawartości tej sekcji.",
        });
        onClose();
        return;
      }
      onClose();
      toast.error("Nie udało się usunąć pytania", {
        description: "Wystąpił nieoczekiwany błąd. Spróbuj ponownie.",
      });
      return;
    }
  };

  const onDeleteQuestion = async () => {
    if (!question) return;

    try {
      await deleteFaqQuestion(faqId, question.id);
      onClose();
      toast.success("Pytanie zostało usunięte");
      return;
    } catch (error) {
      const { status } = error as AxiosError;

      if (status === 403) {
        toast.error("Brak uprawnień", {
          description: "Nie masz uprawnień do usuwania zawartości tej sekcji.",
        });
        onClose();
        return;
      }
      if (status === 404) {
        onClose();
        toast.error("Wystąpił błąd", {
          description:
            "Nie znaleziono pytania. Mogło zostać wcześniej usunięte.",
        });
        return;
      }

      onClose();
      toast.error("Nie udało się usunąć pytania", {
        description: "Wystąpił nieoczekiwany błąd. Spróbuj ponownie.",
      });
      return;
    }
  };

  if (!type) return null;

  switch (type) {
    case "add":
      return (
        <AddFaqQuestionModal
          open
          isPending={isAddFaqQuestionPending}
          onClose={onClose}
          onSave={onAddQuestion}
        />
      );

    case "edit":
      if (!question) return null;

      return (
        <EditFaqQuestionModal
          open
          isPending={isUpdateFaqQuestionPending}
          question={question.question}
          answer={question.answer}
          onClose={onClose}
          onSave={onUpdateQuestion}
        />
      );

    case "delete":
      if (!question) return null;

      return (
        <ConfirmDialog
          isOpen
          title="Usunąć pytanie?"
          type="warning"
          onCancel={onClose}
          onConfirm={onDeleteQuestion}
          requireConfirmation
          isConfirmEnabled
          isLoading={isFaqQuestionDeletePending}
        >
          Czy na pewno chcesz usunąć pytanie:
          <br />
          <b>{question.question}</b>?
          <br />
          Tej operacji nie można cofnąć.
        </ConfirmDialog>
      );

    default:
      return null;
  }
};
