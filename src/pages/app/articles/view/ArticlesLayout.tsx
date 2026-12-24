import { PageContainer } from "../../../../components/shared/PageContainer";
import { ArticlesPage } from "./ArticlesPage";

export const ArticlesLayout = () => {
  return (
    <PageContainer variant="extraWide">
      <div className="px-4 py-5 sm:px-5 sm:py-4 lg:px-10 lg:py-6.5 space-y-3">
        {/* <AppBreadcrumbs /> */}
        <ArticlesPage />
      </div>
    </PageContainer>
  );
};
