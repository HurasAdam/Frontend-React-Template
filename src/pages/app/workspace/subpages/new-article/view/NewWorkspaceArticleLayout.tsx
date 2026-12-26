import { FilePlus } from "lucide-react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { PageContainer } from "../../../../../../components/shared/PageContainer";
import { TopBar } from "../../../../../../components/topbar/workspace-topbar";
import type { WorkspaceContext } from "../../settings/view/Settings";
import { NewWorkspaceArticlePage } from "./NewWorkspaceArticlePage";

export const NewWorkspaceArticleLayout = () => {
  const { workspace } = useOutletContext<WorkspaceContext>();
  const navigate = useNavigate();
  return (
    <>
      <TopBar
        breadcrumbs={[
          {
            label: "Nowy artykuł",
            icon: FilePlus,
            iconClassName: "text-emerald-500",
          },
        ]}
        containerVariant="wide"
        onBack={() => navigate(-1)}
        workspaceId={workspace.id}
      />

      <PageContainer variant="wide">
        <NewWorkspaceArticlePage />
      </PageContainer>
    </>
  );
};
