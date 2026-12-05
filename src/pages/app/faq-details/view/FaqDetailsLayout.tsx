import { PageContainer } from "../../../../components/shared/PageContainer";
import { FaqDetailsPage } from "./FaqDetailsPage";

export const FaqDetailsLayout = () => {
  return (
    <PageContainer variant="wide">
      <div className="px-4 py-6 lg:px-8 lg:py-8">
        <FaqDetailsPage />
      </div>
    </PageContainer>
  );
};
