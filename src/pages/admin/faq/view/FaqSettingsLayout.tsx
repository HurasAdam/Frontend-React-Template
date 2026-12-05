import { PageContainer } from "../../../../components/shared/PageContainer";
import { FaqSettingsPage } from "./FaqSettingsPage";

const FaqSettingsLayout = () => {
  return (
    <PageContainer variant="wide">
      <div className="px-4  lg:px-6">
        <FaqSettingsPage />
      </div>
    </PageContainer>
  );
};

export default FaqSettingsLayout;
