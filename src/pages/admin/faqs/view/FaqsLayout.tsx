import { useNavigate } from "react-router-dom";
import { PageContainer } from "../../../../components/shared/PageContainer";
import { FaqsPage } from "./FaqsPage";

const FaqsLayout = () => {
  const navigate = useNavigate();

  const openAdd = () => {
    navigate("/admin/faqs/new");
  };

  return (
    <PageContainer variant="full">
      <div className="px-4  lg:px-6">
        <FaqsPage openAdd={openAdd} />
      </div>
    </PageContainer>
  );
};

export default FaqsLayout;
