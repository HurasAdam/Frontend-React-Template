import { PageContainer } from "../../../../components/shared/PageContainer";
import { UserFaqSettingsPage } from "./UserFaqSettingsPage";

export const UserFaqSettingsLayout = () => {
  return (
    <PageContainer variant="wide">
      <div className="px-4 py-6 lg:px-8 lg:py-8">
        <UserFaqSettingsPage />
      </div>
    </PageContainer>
  );
};
