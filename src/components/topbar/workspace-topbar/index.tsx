/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  ArrowLeftFromLine,
  ChevronRight,
  History,
  Menu,
  Plus,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { Fragment } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import {
  PageContainer,
  type PageContainerVariant,
} from "../../shared/PageContainer";

type BreadcrumbItemData = {
  label: string;
  href?: string;
  icon?: LucideIcon;
  iconClassName?: string;
};

type TopBarProps = {
  breadcrumbs: BreadcrumbItemData[];
  rootBreadcrumb?: BreadcrumbItemData;
  onBack?: () => void;
  onToggleMobileSidebar?: () => void;
  containerVariant?: PageContainerVariant;
};

export function TopBar({
  breadcrumbs,
  rootBreadcrumb,
  onBack,
  onToggleMobileSidebar,
  containerVariant = "extraWide",
}: TopBarProps) {
  const navigate = useNavigate();
  const { id: workspaceId } = useParams<{ id: string }>();

  const allBreadcrumbs = rootBreadcrumb
    ? [rootBreadcrumb, ...breadcrumbs]
    : breadcrumbs;

  const iconButtonClassName = cn(
    "flex size-9 shrink-0 items-center justify-center rounded-xl",
    "text-muted-foreground transition-all duration-200",
    "hover:bg-muted hover:text-foreground",
    "active:scale-95",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
  );

  return (
    <header className="sticky top-0 z-30 w-full shrink-0 border-b border-border/40 bg-background/90 backdrop-blur-xl">
      <PageContainer variant={containerVariant}>
        <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
          {/* Left navigation */}
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            {onToggleMobileSidebar && (
              <button
                type="button"
                onClick={onToggleMobileSidebar}
                aria-label="Otwórz menu biblioteki"
                title="Menu"
                className={cn(iconButtonClassName, "lg:hidden")}
              >
                <Menu size={19} strokeWidth={1.8} />
              </button>
            )}

            {onBack && (
              <>
                <button
                  type="button"
                  onClick={onBack}
                  aria-label="Wróć do poprzedniej strony"
                  title="Wróć"
                  className={iconButtonClassName}
                >
                  <ArrowLeft size={18} strokeWidth={1.8} />
                </button>

                <div className="h-5 w-px shrink-0 bg-border/70" />
              </>
            )}

            {/* Breadcrumbs */}
            <div className="min-w-0 overflow-hidden">
              <Breadcrumb>
                <BreadcrumbList className="flex-nowrap gap-1.5">
                  {allBreadcrumbs.map((breadcrumb, index) => {
                    const isLast = index === allBreadcrumbs.length - 1;
                    const Icon = breadcrumb.icon;

                    return (
                      <Fragment key={`${breadcrumb.label}-${index}`}>
                        {index > 0 && (
                          <BreadcrumbSeparator className="shrink-0 text-muted-foreground/40 [&>svg]:size-3.5">
                            <ChevronRight strokeWidth={1.8} />
                          </BreadcrumbSeparator>
                        )}

                        <BreadcrumbItem
                          className={cn("min-w-0", isLast && "overflow-hidden")}
                        >
                          {breadcrumb.href && !isLast ? (
                            <BreadcrumbLink asChild>
                              <Link
                                to={breadcrumb.href}
                                className={cn(
                                  "flex min-w-0 items-center gap-2 rounded-sm",
                                  "text-sm font-medium text-muted-foreground",
                                  "transition-colors hover:text-foreground",
                                )}
                              >
                                {Icon && (
                                  <Icon
                                    className={cn(
                                      "size-4 shrink-0",
                                      breadcrumb.iconClassName,
                                    )}
                                    strokeWidth={1.8}
                                  />
                                )}

                                <span className="truncate">
                                  {breadcrumb.label}
                                </span>
                              </Link>
                            </BreadcrumbLink>
                          ) : (
                            <BreadcrumbPage
                              className={cn(
                                "flex min-w-0 items-center gap-2",
                                "truncate text-sm font-semibold text-foreground",
                              )}
                              title={breadcrumb.label}
                            >
                              {Icon && (
                                <Icon
                                  className={cn(
                                    "size-4 shrink-0 text-muted-foreground",
                                    breadcrumb.iconClassName,
                                  )}
                                  strokeWidth={1.8}
                                />
                              )}

                              <span className="truncate">
                                {breadcrumb.label}
                              </span>
                            </BreadcrumbPage>
                          )}
                        </BreadcrumbItem>
                      </Fragment>
                    );
                  })}
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </div>

          {/* Workspace shortcuts */}
          <div className="flex shrink-0 items-center gap-1.5">
            {workspaceId && (
              <>
                {/* New article */}
                <button
                  type="button"
                  onClick={() =>
                    navigate(`/workspace/${workspaceId}/articles/new`)
                  }
                  aria-label="Nowy artykuł"
                  title="Nowy artykuł"
                  className={cn(
                    "group flex size-9 items-center justify-center rounded-xl",
                    "bg-primary/10 text-primary",
                    "transition-all duration-200",
                    "hover:bg-primary/15 hover:shadow-sm",
                    "active:scale-95",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                  )}
                >
                  <Plus size={19} strokeWidth={2} />
                </button>

                {/* Activity */}
                <button
                  type="button"
                  onClick={() => navigate(`/workspace/${workspaceId}/activity`)}
                  aria-label="Historia zmian"
                  title="Historia zmian"
                  className={iconButtonClassName}
                >
                  <History size={18} strokeWidth={1.8} />
                </button>

                {/* Settings */}
                <button
                  type="button"
                  onClick={() => navigate(`/workspace/${workspaceId}/settings`)}
                  aria-label="Ustawienia biblioteki"
                  title="Ustawienia biblioteki"
                  className={iconButtonClassName}
                >
                  <Settings size={18} strokeWidth={1.8} />
                </button>
              </>
            )}

            <div className="mx-1.5 h-5 w-px bg-border/70" />

            {/* Back to knowledge base */}
            <button
              type="button"
              onClick={() => navigate("/")}
              aria-label="Powrót do Bazy wiedzy"
              title="Powrót do Bazy wiedzy"
              className={cn(iconButtonClassName, "text-muted-foreground/80")}
            >
              <ArrowLeftFromLine size={18} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </PageContainer>
    </header>
  );
}
