/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import type { AxiosError } from "axios";
import { toast } from "sonner";

import { ConfirmDialog } from "../../../../components/shared/ConfirmDialog";

import { useAddUserLabel } from "../../../../hooks/user-labels/actions/add";
import { useDeleteUserLabel } from "../../../../hooks/user-labels/actions/delete";
import { useUpdateUserLabel } from "../../../../hooks/user-labels/actions/update";
import { AddUserLabelModal } from "../modals/AddUserLabelModal";
import { EditUserLabelModal } from "../modals/EditUserLabelModal";
import UserLabelsInfoModal from "../modals/UserLabelsInfoModal";
import type { UserLabel, UserLabelModalType, UserLabelPayload } from "../types";

interface Props {
  type: UserLabelModalType;
  isOpen: boolean;
  onClose: () => void;

  labels: UserLabel[];
  label: UserLabel | null;

  onAdd: (payload: UserLabelPayload) => void;
  onUpdate: (labelId: string, payload: UserLabelPayload) => void;
  onDelete: (labelId: string) => void;

  isPending: boolean;
}

export default function UserLabelModalsSection({
  type,
  isOpen,
  onClose,
  labels,
  label,
}: Props) {
  const { addUserLabel, isAddUserLabelPending } = useAddUserLabel();
  const { updateUserLabel, isUpdateUserLabelPending } = useUpdateUserLabel();
  const { deleteUserLabel, isDeleteUserLabelPending } = useDeleteUserLabel();

  const handleAdd = async (payload: UserLabelPayload) => {
    try {
      await addUserLabel(payload);

      onClose();
      toast.success("Etykieta została utworzona.");
    } catch (error) {
      const { status } = error as AxiosError;

      if (status === 409) {
        toast.error("Etykieta o podanej nazwie już istnieje.");
        return;
      }

      toast.error("Nie udało się utworzyć etykiety.");
    }
  };

  const handleUpdate = async (payload: UserLabelPayload) => {
    if (!label) return;

    try {
      await updateUserLabel(label.id, payload);

      onClose();
      toast.success("Etykieta została zaktualizowana.");
    } catch (error) {
      const { status } = error as AxiosError;

      if (status === 409) {
        toast.error("Etykieta o podanej nazwie już istnieje.");
        return;
      }

      toast.error("Nie udało się zaktualizować etykiety.");
    }
  };

  const handleDelete = async () => {
    if (!label) return;

    try {
      await deleteUserLabel(label.id);

      onClose();
      toast.success("Etykieta została usunięta.");
    } catch {
      toast.error("Nie udało się usunąć etykiety.");
    }
  };

  if (!type) return null;

  switch (type) {
    case "add":
      return (
        <AddUserLabelModal
          isOpen={isOpen}
          onClose={onClose}
          labels={labels}
          isPending={isAddUserLabelPending}
          onSubmit={handleAdd}
        />
      );

    case "edit":
      if (!label) return null;

      return (
        <EditUserLabelModal
          isOpen={isOpen}
          onClose={onClose}
          label={label}
          labels={labels}
          isPending={isUpdateUserLabelPending}
          onSubmit={handleUpdate}
        />
      );

    case "delete":
      if (!label) return null;

      return (
        <ConfirmDialog
          isOpen={isOpen}
          title="Usunąć etykietę?"
          onCancel={onClose}
          onConfirm={handleDelete}
          isConfirmEnabled
          isLoading={isDeleteUserLabelPending}
        >
          Czy na pewno chcesz usunąć etykietę{" "}
          <strong className="text-primary">{label.name}</strong>?
          <br />
          Artykuły pozostaną bez zmian. Usunięte zostaną jedynie przypisania tej
          etykiety do artykułów.
        </ConfirmDialog>
      );

    case "info":
      return (
        <UserLabelsInfoModal
          open={isOpen}
          onOpenChange={(open) => {
            if (!open) onClose();
          }}
        />
      );

    default:
      return null;
  }
}
