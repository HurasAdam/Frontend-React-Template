import { cn, getInitials } from "@/lib/utils";
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  FolderCog,
  History,
  Settings,
  Users,
} from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import type { IWorkspaceInfo } from "../../../pages/app/workspace/subpages/settings/view/Settings";
import type { AuthUserData } from "../../../services/auth/auth.types";
import type { IFolder } from "../../../services/workspace-folders/types";
import { WorkspaceSwitcher } from "../workspace-switcher";

type SidebarProps = {
  onClose: () => void;
  isMobileOpen: boolean;
  workspace: IWorkspaceInfo;
  folders: IFolder[];
  currentUser: AuthUserData;
};

export function Sidebar({
  onClose,
  isMobileOpen,
  workspace,
  folders,
  currentUser,
}: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const { id: workspaceId } = useParams<{ id: string }>();
  const basePath = `/workspace/${workspaceId}`;

  const isActive = (path: string) => {
    if (path === basePath) {
      return (
        location.pathname === basePath || location.pathname === `${basePath}/`
      );
    }

    return location.pathname.startsWith(path);
  };

  const navigateTo = (path: string) => {
    navigate(path);
    onClose();
  };

  const navigationItems = [
    {
      label: "Artykuły",
      icon: BookOpen,
      path: basePath,
    },
    {
      label: "Obszary",
      icon: FolderCog,
      path: `${basePath}/folders`,
      count: folders.length,
    },
    {
      label: "Etykiety",
      icon: Bookmark,
      path: `${basePath}/labels`,
    },
    {
      label: "Członkowie",
      icon: Users,
      path: `${basePath}/members`,
    },
    {
      label: "Aktywność",
      icon: History,
      path: `${basePath}/activity`,
    },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px] lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-dvh w-[258px] shrink-0 flex-col overflow-hidden",
          "border-r border-border/70 bg-card",
          "transition-transform duration-300 ease-out",
          isMobileOpen ? "translate-x-0" : "-translate-x-full",
          "lg:relative lg:inset-auto lg:z-auto lg:h-dvh lg:translate-x-0",
        )}
      >
        {/* Header */}
        <div className="flex h-[66px] shrink-0 items-center gap-3 border-b border-border/60 px-5">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-[#e95420] text-white">
            <BookOpen size={16} strokeWidth={2} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-bold tracking-[-0.02em]">Kolekcje</p>

            <p className="mt-0.5 text-[10px] text-muted-foreground">
              Przestrzeń robocza
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigateTo("/articles")}
            title="Powrót do bazy wiedzy"
            className={cn(
              "flex size-8 shrink-0 items-center justify-center rounded-lg",
              "text-muted-foreground transition-colors",
              "hover:bg-muted hover:text-foreground",
            )}
          >
            <ArrowLeft size={15} />
          </button>
        </div>

        {/* Current workspace */}
        <div className="shrink-0 px-4 pt-6">
          <p className="mb-2 px-2 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground/80">
            Aktualna kolekcja
          </p>

          <div className="rounded-lg border border-border/70 bg-background px-2 py-2">
            <WorkspaceSwitcher workspace={workspace} onClose={onClose} />
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-8 min-h-0 flex-1 overflow-y-auto px-4">
          <p className="mb-2 px-2 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground/80">
            Przestrzeń
          </p>

          <nav className="space-y-1">
            {navigationItems.map(({ label, icon: Icon, path, count }) => {
              const active = isActive(path);

              return (
                <button
                  key={path}
                  type="button"
                  onClick={() => navigateTo(path)}
                  className={cn(
                    "group relative flex h-10 w-full items-center gap-3 rounded-lg px-3",
                    "text-[12px] font-medium transition-colors",
                    active
                      ? "bg-[#e95420]/[0.09] text-[#c74618] dark:text-[#ff916c]"
                      : "text-muted-foreground hover:bg-muted/65 hover:text-foreground",
                  )}
                >
                  {active && (
                    <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#e95420]" />
                  )}

                  <Icon size={17} strokeWidth={active ? 2 : 1.8} />

                  <span className="flex-1 text-left">{label}</span>

                  {typeof count === "number" && (
                    <span
                      className={cn(
                        "text-[10px] tabular-nums",
                        active
                          ? "text-[#c74618]/75 dark:text-[#ff916c]/75"
                          : "text-muted-foreground/70",
                      )}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom section */}
        <div className="shrink-0 px-4 pb-4">
          <div className="mb-3 border-t border-border/60" />

          <button
            type="button"
            onClick={() => navigateTo(`${basePath}/settings`)}
            className={cn(
              "flex h-10 w-full items-center gap-3 rounded-lg px-3",
              "text-[12px] font-medium transition-colors",
              isActive(`${basePath}/settings`)
                ? "bg-[#e95420]/[0.09] text-[#c74618] dark:text-[#ff916c]"
                : "text-muted-foreground hover:bg-muted/65 hover:text-foreground",
            )}
          >
            <Settings size={17} strokeWidth={1.8} />
            Ustawienia kolekcji
          </button>

          {/* Current user */}
          <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-border/70 bg-background px-3 py-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#e8e5df] text-[10px] font-bold text-stone-600 dark:bg-stone-700 dark:text-stone-100">
              {getInitials(currentUser.name, currentUser.surname)}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-semibold">
                {currentUser.name} {currentUser.surname}
              </p>

              <p className="truncate text-[10px] text-muted-foreground">
                {currentUser.email}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
