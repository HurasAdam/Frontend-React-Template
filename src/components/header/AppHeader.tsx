/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import {
  Bell,
  Check,
  ClipboardPenLine,
  Headset,
  Layers,
  Plus,
  Settings,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { AppBreadcrumbs } from "../breadcrumbs/AppBreadcrumbs";
import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { SidebarTrigger, useSidebar } from "../ui/sidebar";

const workspaces = [
  { id: "helpdesk", name: "Pomoc techniczna" },
  { id: "administration", name: "Administracja" },
  { id: "deployments", name: "Wdrożenia" },
];

export const AppHeader = () => {
  const { open } = useSidebar();
  const [activeWorkspace, setActiveWorkspace] = useState(workspaces[0]);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between border-b border-border/60 bg-background/90 px-6 backdrop-blur-md">
      <div
        className={`${open ? "mx-auto flex w-full items-center justify-between" : " mx-auto flex w-full items-center justify-between"} `}
      >
        {/* Navigation */}
        <div className="flex min-w-0 items-center gap-3">
          <SidebarTrigger className="size-7 shrink-0 rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" />

          <div className="h-5 w-px shrink-0 bg-border/70" />

          {/* Workspace switcher */}
          <Popover open={workspaceOpen} onOpenChange={setWorkspaceOpen}>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8 shrink-0 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
                aria-label={`Workspace: ${activeWorkspace.name}`}
                title={activeWorkspace.name}
              >
                <Layers className="size-[17px]" />
              </Button>
            </PopoverTrigger>

            <PopoverContent
              align="start"
              sideOffset={8}
              className="w-56 rounded-xl p-1.5"
            >
              <p className="px-2.5 py-2 text-xs font-medium text-muted-foreground">
                Workspace
              </p>

              <div className="space-y-0.5">
                {workspaces.map((workspace) => {
                  const isActive = activeWorkspace.id === workspace.id;

                  return (
                    <button
                      key={workspace.id}
                      type="button"
                      onClick={() => {
                        setActiveWorkspace(workspace);
                        setWorkspaceOpen(false);
                      }}
                      className={`
                        flex w-full items-center gap-2 rounded-lg
                        px-2.5 py-2 text-left text-sm transition-colors
                        ${
                          isActive
                            ? "bg-muted text-foreground"
                            : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                        }
                      `}
                    >
                      <Headset className="size-4 shrink-0" />

                      <span className="min-w-0 flex-1 truncate">
                        {workspace.name}
                      </span>

                      {isActive && <Check className="size-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <div className="my-1 h-px bg-border/70" />

              <button
                type="button"
                onClick={() => setWorkspaceOpen(false)}
                className="
                  flex w-full items-center gap-2 rounded-lg
                  px-2.5 py-2 text-sm text-muted-foreground
                  transition-colors hover:bg-muted/60 hover:text-foreground
                "
              >
                <Plus className="size-4" />
                Dodaj workspace
              </button>
            </PopoverContent>
          </Popover>

          <AppBreadcrumbs />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            asChild
            size="icon"
            variant="ghost"
            className="size-9 rounded-lg border border-border/60 bg-muted/40 text-foreground shadow-none transition-colors hover:bg-muted"
            title="Dodaj artykuł"
            aria-label="Dodaj artykuł"
          >
            <Link to="/articles/new">
              <Plus className="size-[17px]" />
            </Link>
          </Button>

          <Button
            asChild
            size="icon"
            variant="ghost"
            className="size-9 rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            title="Odnotuj temat"
            aria-label="Odnotuj temat"
          >
            <Link to="/register-activity">
              <ClipboardPenLine className="size-[17px]" />
            </Link>
          </Button>

          <Button
            type="button"
            size="icon"
            variant="ghost"
            className="size-9 rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            title="Powiadomienia"
            aria-label="Powiadomienia"
          >
            <Bell className="size-[17px]" />
          </Button>

          <div className="mx-2 h-5 w-px bg-border/70" />

          <Button
            asChild
            size="icon"
            variant="ghost"
            className="size-9 rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            title="Ustawienia"
            aria-label="Ustawienia"
          >
            <Link to="/settings">
              <Settings className="size-[17px]" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
};
