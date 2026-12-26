import { FileText } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import { PageContainer } from "../../../../../../components/shared/PageContainer";
import { TopBar } from "../../../../../../components/topbar/workspace-topbar";

import { useFindOneWorkspaceArticleQuery } from "../../../../../../hooks/workspace-articles/queries/use-workspace-articles.queries";
import { WorkspaceArticlePage } from "./WorkspaceArticlePage";

export default function WorkspaceArticleLayout() {
  const { id: workspaceId, articleId } = useParams();
  const navigate = useNavigate();

  const query = useFindOneWorkspaceArticleQuery(workspaceId!, articleId!);

  return (
    <>
      <TopBar
        breadcrumbs={[
          {
            label: "Szczegóły artykułu",
            icon: FileText,
            iconClassName: "text-muted-foreground",
          },
        ]}
        containerVariant="extraWide"
        onBack={() => navigate(-1)}
      />

      <PageContainer variant="extraWide">
        <WorkspaceArticlePage
          article={query.data}
          isLoading={query.isLoading}
          isError={query.isError}
          refetch={query.refetch}
        />
      </PageContainer>
    </>
  );
}
