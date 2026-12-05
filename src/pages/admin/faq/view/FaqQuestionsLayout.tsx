import { PageContainer } from "../../../../components/shared/PageContainer";
import { FaqQuestionsPage } from "./FaqQuestionsPage";

const FaqQuestionsLayout = () => {
  return (
    <PageContainer variant="wide">
      <div className="px-4  lg:px-6">
        <FaqQuestionsPage />
      </div>
    </PageContainer>
  );
};

export default FaqQuestionsLayout;
