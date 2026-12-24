/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import type { AxiosError } from "axios";
import { toast } from "sonner";

import type { JstSchool, JstSchoolModalType } from "../hooks/useJstSchoolModal";

import type { AddJstSchoolPayload } from "../validation/add-school";

import { ConfirmDialog } from "../../../../components/shared/ConfirmDialog";
import { useAddJstSchool } from "../../../../hooks/jst-schools/actions/add";
import { useDeleteJstSchool } from "../../../../hooks/jst-schools/actions/delete";
import { useUpdateJstSchool } from "../../../../hooks/jst-schools/actions/update";
import { AddJstSchoolModal } from "../modals/AddJstSchoolModal";
import { EditJstSchoolModal } from "../modals/EditJstSchoolModal";
import type { UpdateJstSchoolPayload } from "../validation/update-school";

// import { EditJstSchoolModal } from "../modals/EditJstSchoolModal";
// import { ConfirmDialog } from "../../../../components/shared/ConfirmDialog";

interface Props {
  type: JstSchoolModalType;
  jstProjectId: string;
  school: JstSchool | null;
  onClose: () => void;
}

export function JstSchoolModalsSection({
  type,
  jstProjectId,
  school,
  onClose,
}: Props) {
  const { addJstSchool, isAddJstSchoolPending } = useAddJstSchool();
  const { updateJstSchool, isUpdateJstSchoolPending } = useUpdateJstSchool();
  const { deleteJstSchool, isDeleteJstSchoolPending } = useDeleteJstSchool();

  const handleAdd = async (payload: AddJstSchoolPayload) => {
    try {
      await addJstSchool({
        ...payload,
        jstProjectId,
      });

      onClose();
      toast.success("Szkoła została dodana.");
      return;
    } catch (error) {
      const { status } = error as AxiosError;

      if (status === 409) {
        toast.error("Szkoła o tej nazwie już istnieje.");
        return;
      }

      toast.error("Nie udało się dodać szkoły.");
      return;
    }
  };

  const handleUpdate = async (payload: UpdateJstSchoolPayload) => {
    if (!school) return;

    try {
      await updateJstSchool(jstProjectId, school.id, payload);

      onClose();
      toast.success("Dane szkoły zostały zaktualizowane.");
    } catch (error) {
      const { status } = error as AxiosError;

      if (status === 409) {
        toast.error("Szkoła o tej nazwie już istnieje.");
        return;
      }

      toast.error("Nie udało się zaktualizować danych szkoły.");
    }
  };

  const handleDelete = async () => {
    if (!school) return;

    try {
      await deleteJstSchool(jstProjectId, school.id);

      onClose();
      toast.success("Szkoła została usunięta");
    } catch (error) {
      const { status } = error as AxiosError;

      if (status === 409) {
        toast.error("Szkoła o tej nazwie już istnieje.");
        return;
      }

      toast.error("Nie udało się zaktualizować danych szkoły.");
    }
  };

  switch (type) {
    case "add":
      return (
        <AddJstSchoolModal
          open
          isPending={isAddJstSchoolPending}
          onClose={onClose}
          onSave={handleAdd}
        />
      );

    case "edit":
      if (!school) return null;

      return (
        <EditJstSchoolModal
          open
          school={school}
          isPending={isUpdateJstSchoolPending}
          onClose={onClose}
          onSave={handleUpdate}
        />
      );

    case "delete":
      if (!school) return null;

      return (
        <ConfirmDialog
          isOpen
          title={`Czy na pewno chcesz usunąć szkołę „${school.name}”?`}
          onCancel={onClose}
          onConfirm={handleDelete}
          requireConfirmation
          isConfirmEnabled
          isLoading={isDeleteJstSchoolPending}
        >
          Tej operacji nie można cofnąć.
        </ConfirmDialog>
      );

    default:
      return null;
  }
}
