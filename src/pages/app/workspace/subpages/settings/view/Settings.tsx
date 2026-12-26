import { SettingsIcon } from "lucide-react";
import { useOutletContext } from "react-router-dom";
import { ConfirmDialog } from "../../../../../../components/shared/ConfirmDialog";
import { useConfirmDialog } from "../../../../../../components/shared/hooks/useConfirmDialog";
import type { IFolder } from "../../../../../../services/workspace-folders/types";
import BasicSettings from "../components/BasicSettings";
import DangerZone from "../components/DangerZone";
import PageHeader from "../components/PageHeader";
import { useEditModal } from "../hooks/useEditModal";
import { WorkspaceEditModalSection } from "../modals/WorkspaceEditModalSection";

export interface IWorkspaceInfo {
  id: string;
  name: string;
  description: string;
  labelColor: string;
  iconKey: string;
  emoji: string;
}

export type WorkspaceContext = {
  workspace: IWorkspaceInfo;
  folders: IFolder[];
};

export const Settings = () => {
  const { workspace } = useOutletContext<WorkspaceContext>();

  const editModal = useEditModal();
  const deleteModal = useConfirmDialog();

  const onDelete = (workspace: IWorkspaceInfo) => {
    deleteModal.open({
      title: "Czy jesteś pewien?",
      type: "warning",
      description: (
        <>
          <p className="mb-3">
            Czy na pewno chcesz usunąć kolekcję <b>{workspace.name}</b>?
          </p>

          <p className="text-sm text-muted-foreground">
            Po zatwierdzeniu kolekcja oraz wszystkie powiązane z nią dane
            zostaną trwale usunięte. Tej operacji nie można cofnąć.
          </p>
        </>
      ),
      data: workspace,
      onConfirm: (workspace) => () => {
        console.log(workspace);
      },
    });
  };

  return (
    <div>
      <PageHeader
        title="Ustawienia"
        description="zarządzaj ustawieniami kolekcji"
        icon={SettingsIcon}
      />
      <BasicSettings workspace={workspace} onEdit={editModal.open} />

      <DangerZone workspace={workspace} onDelete={onDelete} />

      <WorkspaceEditModalSection
        type={editModal.type}
        isOpen={editModal.isOpen}
        onClose={editModal.close}
        workspace={workspace}
      />

      <ConfirmDialog
        isOpen={deleteModal.isOpen}
        title={deleteModal.title}
        type={deleteModal.type}
        onCancel={deleteModal.close}
        onConfirm={deleteModal.confirm}
        isLoading={false}
        requireConfirmation={true}
        isConfirmEnabled={true}
      >
        {deleteModal.description}
      </ConfirmDialog>
    </div>
  );
};
