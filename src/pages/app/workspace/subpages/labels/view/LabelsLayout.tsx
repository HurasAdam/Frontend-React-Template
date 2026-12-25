/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { Tags } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { PageContainer } from "../../../../../../components/shared/PageContainer";
import { TopBar } from "../../../../../../components/topbar/workspace-topbar";
import Labels from "./LabelsPage";

export const LabelsLayout = () => {
  const navigate = useNavigate();

  return (
    <>
      <TopBar
        containerVariant="wide"
        breadcrumbs={[
          {
            label: "Etykiety",
            icon: Tags,
          },
        ]}
        onBack={() => navigate(-1)}
      />

      <PageContainer variant="wide">
        <Labels />
      </PageContainer>
    </>
  );
};

export default LabelsLayout;
