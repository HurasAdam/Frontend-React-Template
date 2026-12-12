import { PageContainer } from "../../../../components/shared/PageContainer";
import { ArticlesPage } from "./ArticlesPage";

export const ArticlesLayout = () => {
  return (
    <PageContainer variant="extraWide">
      <div className="px-4 py-6 lg:px-8 lg:py-6">
        <ArticlesPage />
      </div>
    </PageContainer>
  );
};
