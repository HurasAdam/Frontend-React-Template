/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  ArrowUpLeft,
  ChevronRight,
  Menu,
  type LucideIcon,
} from "lucide-react";
import { Fragment } from "react";
import { Link, useNavigate } from "react-router-dom";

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

  const allBreadcrumbs = rootBreadcrumb
    ? [rootBreadcrumb, ...breadcrumbs]
    : breadcrumbs;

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
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-lg lg:hidden",
                  "text-muted-foreground transition-colors",
                  "hover:bg-muted hover:text-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                )}
              >
                <Menu className="size-[19px]" strokeWidth={1.8} />
              </button>
            )}

            {onBack && (
              <>
                <button
                  type="button"
                  onClick={onBack}
                  aria-label="Wróć do poprzedniej strony"
                  title="Wróć"
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-lg",
                    "text-muted-foreground transition-colors",
                    "hover:bg-muted hover:text-foreground",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                  )}
                >
                  <ArrowLeft className="size-[18px]" strokeWidth={1.8} />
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

          {/* Back to knowledge base */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={() => navigate("/")}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-lg px-2.5",
                "text-[13px] font-medium text-muted-foreground",
                "transition-colors hover:bg-muted hover:text-foreground",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
              )}
            >
              <ArrowUpLeft className="size-[17px] shrink-0" strokeWidth={1.8} />

              <span className="hidden sm:inline">Powrót do Bazy wiedzy</span>

              <span className="sm:hidden">Baza wiedzy</span>
            </button>
          </div>
        </div>
      </PageContainer>
    </header>
  );
}
