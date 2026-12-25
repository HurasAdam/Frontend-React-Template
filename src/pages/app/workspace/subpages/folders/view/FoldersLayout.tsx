import { FolderCog } from "lucide-react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { PageContainer } from "../../../../../../components/shared/PageContainer";
import { TopBar } from "../../../../../../components/topbar/workspace-topbar";
import type { WorkspaceContext } from "../../settings/view/Settings";
import ModalsSection from "../components/ModalsSection";
import { useFolderModal } from "../hooks/useFolderModal";
import { Folders } from "./Folders";

export const FoldersLayout = () => {
  const { workspace } = useOutletContext<WorkspaceContext>();
  const folderModal = useFolderModal();
  const navigate = useNavigate();

  return (
    <>
      <TopBar
        breadcrumbs={[
          {
            label: "Zarządzanie obszarami",
            icon: FolderCog,
            iconClassName: "text-amber-500",
          },
        ]}
        containerVariant="extraWide"
        onBack={() => navigate(-1)}
        workspaceId={workspace.id}
      />

      <PageContainer variant="extraWide">
        <Folders folderModal={folderModal} />
      </PageContainer>

      <ModalsSection
        isOpen={folderModal.isOpen}
        type={folderModal.type}
        onClose={folderModal.close}
        folder={folderModal.folder}
      />
    </>
  );
};
