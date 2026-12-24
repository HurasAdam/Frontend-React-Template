import { useNavigate } from "react-router-dom";
import { PageContainer } from "../../../../components/shared/PageContainer";
import { NewWorkspacePage } from "./NewWorkspacePage";

export const NewWorkspaceLayout = () => {
  const navigate = useNavigate();

  const onBack = (): void => {
    navigate(-1);
  };

  return (
    <PageContainer variant="wide">
      <div className="px-4 py-5 sm:px-5 sm:py-4 lg:px-10 lg:py-6.5">
        <NewWorkspacePage onClose={onBack} />
      </div>
    </PageContainer>
  );
};
