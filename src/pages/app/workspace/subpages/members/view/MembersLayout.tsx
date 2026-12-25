/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { PageContainer } from "../../../../../../components/shared/PageContainer";
import { TopBar } from "../../../../../../components/topbar/workspace-topbar";

import { Members } from "./Members";

export const MembersLayout = () => {
  const navigate = useNavigate();

  return (
    <>
      <TopBar
        containerVariant="wide"
        breadcrumbs={[
          {
            label: "Członkowie",
            icon: Users,
          },
        ]}
        onBack={() => navigate(-1)}
      />

      <PageContainer variant="wide">
        <Members />
      </PageContainer>
    </>
  );
};

export default MembersLayout;
