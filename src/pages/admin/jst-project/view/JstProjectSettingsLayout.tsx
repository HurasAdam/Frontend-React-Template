import { PageContainer } from "../../../../components/shared/PageContainer";
import { JstProjectSettingsPage } from "./JstProjectSettingsPage";

const JstProjectSettingsLayout = () => {
  return (
    <PageContainer variant="wide">
      <div className="px-4  lg:px-6">
        <JstProjectSettingsPage />
      </div>
    </PageContainer>
  );
};

export default JstProjectSettingsLayout;
