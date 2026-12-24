import { PageContainer } from "../../../../components/shared/PageContainer";
import { ArticlePage } from "./ArticlePage";

export const ArticleLayout = () => {
  return (
    <PageContainer variant="wide">
      <div className="px-4 py-6 lg:px-5 lg:py-6.5 space-y-2">
        {/* <AppBreadcrumbs /> */}

        <ArticlePage />
      </div>
    </PageContainer>
  );
};
