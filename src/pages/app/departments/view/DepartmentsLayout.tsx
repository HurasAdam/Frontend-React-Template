import { PageContainer } from "../../../../components/shared/PageContainer";
import { DepartmentsPage } from "./DepartmentsPage";

export const DepartmentsLayout = () => {
  return (
    <PageContainer variant="extraWide">
      <div className="px-4 py-5 sm:px-5 sm:py-4 lg:px-10 lg:py-6.5">
        <DepartmentsPage />
      </div>
    </PageContainer>
  );
};
