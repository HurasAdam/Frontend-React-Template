import { PageContainer } from "../../../../components/shared/PageContainer";
import { NewArticlePage } from "./NewArticlePage";

export const NewArticleLayout = () => {
  return (
    <PageContainer variant="extraWide">
      <div className="px-4 py-5 sm:px-5 sm:py-4 lg:px-10 lg:py-6.5">
        {" "}
        <NewArticlePage />
      </div>
    </PageContainer>
  );
};
