/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import type { AxiosError } from "axios";
import { toast } from "sonner";

import { useAddJstProject } from "../../../../hooks/jst-projects/actions/add";

import type { JstProjectModalType } from "../hooks/useAddJstProjectModal";
import { AddJstProjectModal } from "../modals/AddJstProjectModal";
import type { AddJstProjectPayload } from "../validation/add";

interface Props {
  type: JstProjectModalType;
  isOpen: boolean;
  onClose: () => void;
}

export default function JstProjectModalsSection({
  type,
  isOpen,
  onClose,
}: Props) {
  const { addJstProject, isAddJstProjectPending } = useAddJstProject();

  const onAddJstProject = async (payload: AddJstProjectPayload) => {
    try {
      await addJstProject(payload);

      onClose();
      toast.success("Dodano nowy projekt JST");
    } catch (error) {
      const { status } = error as AxiosError;

      if (status === 409) {
        toast.error("Projekt JST o tej nazwie już istnieje", {
          description: "Wybierz inną nazwę.",
        });
        return;
      }

      toast.error("Nie udało się utworzyć projektu JST.");
    }
  };

  if (!type) return null;

  switch (type) {
    case "ADD":
      return (
        <AddJstProjectModal
          isOpen={isOpen}
          isPending={isAddJstProjectPending}
          onClose={onClose}
          onSubmit={onAddJstProject}
        />
      );

    default:
      return null;
  }
}
