/** @copyright 2026 Adam Huras · @license Apache-2.0 */

import { Newspaper } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { PageContainer } from "../../../../../../components/shared/PageContainer";
import { TopBar } from "../../../../../../components/topbar/workspace-topbar";
import { WorkspaceArticlesPage } from "./Home";

export const HomeLayout = () => {
  const navigate = useNavigate();

  return (
    <>
      <TopBar
        breadcrumbs={[
          {
            label: "Artykuły",
            icon: Newspaper,
          },
        ]}
        containerVariant="extraWide"
        onBack={() => navigate(-1)}
      />

      <PageContainer variant="extraWide">
        <WorkspaceArticlesPage />
      </PageContainer>
    </>
  );
};
