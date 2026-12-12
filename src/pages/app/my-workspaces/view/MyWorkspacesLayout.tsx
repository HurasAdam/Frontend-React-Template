import { PageContainer } from "../../../../components/shared/PageContainer";
import { MyWorkspacesPage } from "./MyWorkspacesPage";

export const MyWorkspacesLayout = () => {
  return (
    <PageContainer variant="extraWide">
      <div className="px-4 py-6 lg:px-8 lg:py-8">
        <MyWorkspacesPage />
      </div>
    </PageContainer>
  );
};
