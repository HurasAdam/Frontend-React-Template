import { PageContainer } from "../../../../components/shared/PageContainer";
import { UserLabelsPage } from "./UserLabelsPage";

export const UserLabelsLayout = () => {
  return (
    <PageContainer variant="default">
      <div className="px-4 py-5 sm:px-5 sm:py-4 lg:px-10 lg:py-10">
        <UserLabelsPage />
      </div>
    </PageContainer>
  );
};
