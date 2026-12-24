import { PageContainer } from "../../../../components/shared/PageContainer";
import { JstProjectSchoolsPage } from "./JstProjectSchoolsPage";

const JstProjectSchoolsLayout = () => {
  return (
    <PageContainer variant="wide">
      <div className="px-4  lg:px-6">
        <JstProjectSchoolsPage />
      </div>
    </PageContainer>
  );
};

export default JstProjectSchoolsLayout;
