import { PageContainer } from "../../../../components/shared/PageContainer";
import { ProjectDetailsPage } from "./ProjectDetailsPage";

export const ProjectDetailsLayout = () => {
  return (
    <PageContainer variant="extraWide">
      <div className="px-4 py-6 lg:px-8 lg:py-8">
        <ProjectDetailsPage />
      </div>
    </PageContainer>
  );
};
