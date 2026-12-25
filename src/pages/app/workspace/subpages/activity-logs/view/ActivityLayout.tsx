import { FolderCog } from "lucide-react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { PageContainer } from "../../../../../../components/shared/PageContainer";
import { TopBar } from "../../../../../../components/topbar/workspace-topbar";
import type { WorkspaceContext } from "../../settings/view/Settings";
import { Activity } from "./ActivityPage";

export const ActivityLayout = () => {
  const { workspace } = useOutletContext<WorkspaceContext>();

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
        containerVariant="wide"
        onBack={() => navigate(-1)}
        workspaceId={workspace.id}
      />

      <PageContainer variant="wide">
        <Activity />
      </PageContainer>
    </>
  );
};
