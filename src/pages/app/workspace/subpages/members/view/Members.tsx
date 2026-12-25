/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { useOutletContext, useParams } from "react-router-dom";

import { useFindMembersByWorkspaceQuery } from "../../../../../../hooks/workspace-members/queries/use-workspace-members.queries";

import type { WorkspaceContext } from "../../settings/view/Settings";
import WorkspaceInviteLinkSection from "../components/InviteCodeSection";
import { MembersSection } from "../components/MembersSection";
import ModalsSection from "../components/ModalsSection";
import { useMemberModal } from "../hooks/useMemberModal";

export const Members = () => {
  const permissions = { addMember: true };

  const { id: workspaceId } = useParams();
  const { workspace } = useOutletContext<WorkspaceContext>();

  const { data: members, isLoading } =
    useFindMembersByWorkspaceQuery(workspaceId);

  const memberModal = useMemberModal();

  return (
    <main className="w-full space-y-6 py-6 sm:py-7 lg:py-8">
      <WorkspaceInviteLinkSection
        inviteCode={workspace?.inviteCode}
        onAddMember={memberModal.openAddMember}
      />

      <MembersSection
        workspaceMembers={members}
        workspaceId={workspaceId}
        isLoading={isLoading}
        permissions={permissions}
        onRequestEdit={memberModal.openEditMember}
        onRequestDelete={memberModal.openDeleteMember}
        onRequestPromote={memberModal.openPromoteMember}
      />

      <ModalsSection
        isOpen={memberModal.isOpen}
        type={memberModal.type}
        onClose={memberModal.closeModal}
        member={memberModal.member}
      />
    </main>
  );
};

export default Members;
