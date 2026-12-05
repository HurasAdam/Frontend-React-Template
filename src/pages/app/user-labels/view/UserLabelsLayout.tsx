import { PageContainer } from "../../../../components/shared/PageContainer";
import { UserLabelsPage } from "./UserLabelsPage";

export const UserLabelsLayout = () => {
  return (
    <PageContainer variant="wide">
      <div className="space-y-8 py-10">
        <UserLabelsPage />
      </div>
    </PageContainer>
  );
};
