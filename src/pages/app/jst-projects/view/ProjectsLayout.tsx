import { PageContainer } from "../../../../components/shared/PageContainer";
import { ProjectsPage } from "./ProjectsPage";

export const ProjectsLayout = () => {
  return (
    <PageContainer variant="extraWide">
      <div className="px-4 py-6 lg:px-8 lg:py-8">
        <ProjectsPage />
      </div>
    </PageContainer>
  );
};
