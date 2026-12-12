import { PageContainer } from "../../../../components/shared/PageContainer";
import { UserFaqsPage } from "./UserFaqsPage";

export const UserFaqsLayout = () => {
  return (
    <PageContainer variant="extraWide">
      <div className="px-4 py-6 lg:px-8 lg:py-8">
        <UserFaqsPage />
      </div>
    </PageContainer>
  );
};
