import { PageContainer } from "../../../../components/shared/PageContainer";
import { JstProjectsPage } from "./JstProjectsPage";

const JstProjectsLayout = () => {
  return (
    <PageContainer variant="full">
      <div className="px-4  lg:px-6">
        <JstProjectsPage />
      </div>
    </PageContainer>
  );
};

export default JstProjectsLayout;
