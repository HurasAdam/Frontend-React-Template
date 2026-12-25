import { Menu } from "lucide-react";
import { useState } from "react";
import { Outlet, useNavigate, useParams } from "react-router-dom";

import { WorkspaceCommandMenu } from "../components/sidebar/workspace-command-menu/workspace-command-menu";
import { Sidebar } from "../components/sidebar/workspace-sidebar";

import { useAuthQuery } from "../hooks/auth/use-auth";
import { useFindAllFoldersByWorkspaceQuery } from "../hooks/workspace-folders/queries/use-workspace-folders.queries";
import {
  useFindOneWorkspaceQuery,
  useFindUserWorkspaceMembershipQuery,
} from "../hooks/workspaces/queries/use-workspace.queries";

import { WorkspaceAccessDenied } from "../pages/app/workspace/components/AccessDenied";
import { PageLoader } from "../pages/app/workspace/components/PageLoader";

export const WorkspaceLayout = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const {
    data: membership,
    isLoading: isMembershipLoading,
    error,
  } = useFindUserWorkspaceMembershipQuery(id);

  const { data: currentUser, isLoading: isAuthLoading } = useAuthQuery();

  const { data: workspace, isLoading: isWorkspaceDataLoading } =
    useFindOneWorkspaceQuery(id);

  const { data: folders = [], isLoading: isFoldersLoading } =
    useFindAllFoldersByWorkspaceQuery(id);

  const closeMobileSidebar = () => {
    setIsMobileOpen(false);
  };

  if (
    isWorkspaceDataLoading ||
    isMembershipLoading ||
    isAuthLoading ||
    isFoldersLoading
  ) {
    return <PageLoader message="Trwa ładowanie kolekcji" />;
  }

  if (error || !membership) {
    return <WorkspaceAccessDenied message="Nie masz dostępu do tej kolekcji" />;
  }

  if (!workspace || !currentUser) {
    return <PageLoader message="Trwa ładowanie kolekcji" />;
  }

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      {/* Sidebar */}
      <Sidebar
        currentUser={currentUser}
        workspace={workspace}
        folders={folders}
        isMobileOpen={isMobileOpen}
        onClose={closeMobileSidebar}
      />

      {/* Main content */}
      <main className="flex min-w-0 flex-1 flex-col overflow-y-auto overscroll-y-contain scrollbar-custom">
        {/* Mobile header */}
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-border/70 bg-background/95 px-4 backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileOpen(true)}
            aria-label="Otwórz menu kolekcji"
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <Menu size={19} />
          </button>

          <span className="truncate text-sm font-semibold">
            {workspace.name}
          </span>
        </header>

        <div className="min-h-full">
          <Outlet
            context={{
              workspace,
              folders,
            }}
          />
        </div>

        {/* Command menu */}
        <WorkspaceCommandMenu
          onOpenArticle={(articleId) => {
            navigate(`/workspace/${workspace.id}/articles/${articleId}`);
          }}
          onOpenFolder={(folderId) => {
            navigate(`/workspace/${workspace.id}/folders/${folderId}`);
          }}
        />
      </main>
    </div>
  );
};
