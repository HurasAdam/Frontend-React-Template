import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  BookSearch,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Flag,
  FolderClosed,
  ListChecks,
  Package,
  Paperclip,
  Pin,
  Plus,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { getUserLabelColor } from "../../../../constants/user-label-colors";
import { useFindArticlesQuery } from "../../../../hooks/articles/queries/use-articles.queries";
import { useFindCategoriesByProductQuery } from "../../../../hooks/product-categories/queries/use-product-categories.queries";
import { useFindProductsQuery } from "../../../../hooks/products/queries/use-products.queries";
import { useFindMyLabelsQuery } from "../../../../hooks/user-labels/queries/use-user-labels.queries";

type ArticleReviewStatus =
  | "DRAFT"
  | "APPROVED"
  | "REQUIRES_REVERIFICATION"
  | "PENDING_REVIEW"
  | "CHANGES_REQUESTED";

type ArticlePublicationStatus = "UNPUBLISHED" | "PUBLISHED" | "ARCHIVED";

type Article = {
  id: string;
  title: string;
  reviewStatus: ArticleReviewStatus;
  requiresReverification: boolean;
  publicationStatus: ArticlePublicationStatus;
  createdAt: string;
  updatedAt: string | null;
  importantMarker: "star" | "pin" | "warning" | null;
  product: { id: string; name: string } | null;
  category: { id: string; name: string } | null;
  tags: { id: string; name: string }[];
  responseVariantsCount?: number;
  attachmentsCount?: number;
};

type Product = {
  id: string;
  name: string;
  createdBy: string;
  createdAt: string;
  labelColor: string;
};

const PAGE_SIZE = 20;

const reviewStatusConfig: Record<
  ArticleReviewStatus,
  { label: string; className: string; dotClassName: string }
> = {
  DRAFT: {
    label: "Wersja robocza",
    className: "border-border/60 bg-muted/40 text-muted-foreground",
    dotClassName: "bg-muted-foreground/60",
  },
  PENDING_REVIEW: {
    label: "Oczekuje na weryfikację",
    className:
      "border-blue-200/60 bg-blue-50/70 text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300",
    dotClassName: "bg-blue-500",
  },
  APPROVED: {
    label: "Zweryfikowany",
    className:
      "border-emerald-200/60 bg-emerald-50/70 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300",
    dotClassName: "bg-emerald-500",
  },
  REQUIRES_REVERIFICATION: {
    label: "Wymaga weryfikacji",
    className:
      "border-amber-200/60 bg-amber-50/70 text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300",
    dotClassName: "bg-amber-500",
  },
  CHANGES_REQUESTED: {
    label: "Wymaga poprawek",
    className:
      "border-orange-200/60 bg-orange-50/70 text-orange-700 dark:border-orange-400/20 dark:bg-orange-400/10 dark:text-orange-300",
    dotClassName: "bg-orange-500",
  },
};

const publicationStatusConfig: Record<
  ArticlePublicationStatus,
  { label: string; className: string; dotClassName: string }
> = {
  UNPUBLISHED: {
    label: "Nieopublikowany",
    className: "border-border/60 bg-muted/40 text-muted-foreground",
    dotClassName: "bg-muted-foreground/60",
  },
  PUBLISHED: {
    label: "Opublikowany",
    className:
      "border-emerald-200/60 bg-emerald-50/70 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300",
    dotClassName: "bg-emerald-500",
  },
  ARCHIVED: {
    label: "Zarchiwizowany",
    className: "border-border/60 bg-muted/40 text-muted-foreground",
    dotClassName: "bg-muted-foreground/60",
  },
};

const pluralizeArticles = (count: number) => {
  if (count === 1) return "artykuł";
  if (count >= 2 && count <= 4) return "artykuły";
  return "artykułów";
};

const pluralizeVariants = (count: number) => {
  if (count === 1) return "wariant";
  if (count >= 2 && count <= 4) return "warianty";
  return "wariantów";
};

function FilterPopover({
  open,
  onOpenChange,
  trigger,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-[var(--radix-popover-trigger-width)] min-w-[230px] rounded-xl border-border/60 p-1 shadow-lg shadow-black/5"
      >
        {children}
      </PopoverContent>
    </Popover>
  );
}

function ArticleStatus({ article }: { article: Article }) {
  const isReverificationRequired = article.requiresReverification;
  const isVerified =
    !isReverificationRequired && article.reviewStatus === "APPROVED";

  const status = isReverificationRequired
    ? reviewStatusConfig.REQUIRES_REVERIFICATION
    : article.publicationStatus === "ARCHIVED"
      ? publicationStatusConfig.ARCHIVED
      : reviewStatusConfig[article.reviewStatus];

  return (
    <Badge
      variant="outline"
      className={cn(
        "min-h-6 gap-1.5 whitespace-nowrap rounded-md px-2 py-0.5 text-[11px] font-medium leading-4",
        status.className,
      )}
    >
      {isReverificationRequired ? (
        <AlertTriangle className="size-3.5 shrink-0" />
      ) : isVerified ? (
        <CheckCircle2 className="size-3.5 shrink-0" />
      ) : (
        <span
          className={cn("size-1.5 shrink-0 rounded-full", status.dotClassName)}
        />
      )}

      {status.label}
    </Badge>
  );
}

function ArticleMarker({ marker }: { marker: Article["importantMarker"] }) {
  if (marker === "star") {
    return <Star className="size-3.5 shrink-0 fill-amber-500 text-amber-500" />;
  }

  if (marker === "pin") {
    return <Pin className="size-3.5 shrink-0 text-primary" />;
  }

  if (marker === "warning") {
    return <AlertTriangle className="size-3.5 shrink-0 text-amber-500" />;
  }

  return <FileText className="size-3.5 shrink-0 text-muted-foreground/80" />;
}

export function ArticlesPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const { data: userLabels = [] } = useFindMyLabelsQuery();

  const searchParam = searchParams.get("search") ?? "";
  const productFilter = searchParams.get("product") ?? "all";
  const categoryFilter = searchParams.get("category") ?? "all";
  const userLabelFilter = searchParams.get("userLabelId") ?? "all";

  const parsedPage = Number(searchParams.get("page"));
  const currentPage =
    Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const [search, setSearch] = useState(searchParam);
  const [debouncedSearch, setDebouncedSearch] = useState(searchParam);

  const [openProduct, setOpenProduct] = useState(false);
  const [openCategory, setOpenCategory] = useState(false);
  const [openUserLabel, setOpenUserLabel] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedSearch(search.trim()), 350);

    return () => clearTimeout(timeout);
  }, [search]);

  useEffect(() => {
    setSearch(searchParam);
    setDebouncedSearch(searchParam);
  }, [searchParam]);

  useEffect(() => {
    if (debouncedSearch === searchParam) return;

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);

        if (debouncedSearch) next.set("search", debouncedSearch);
        else next.delete("search");

        next.delete("page");
        return next;
      },
      { replace: true },
    );
  }, [debouncedSearch, searchParam, setSearchParams]);

  const { data: articlesResponse, isLoading: isArticlesLoading } =
    useFindArticlesQuery({
      search: debouncedSearch || undefined,
      product: productFilter !== "all" ? productFilter : undefined,
      category: categoryFilter !== "all" ? categoryFilter : undefined,
      userLabelId: userLabelFilter !== "all" ? userLabelFilter : undefined,
      page: currentPage,
      limit: PAGE_SIZE,
    });

  const articles = articlesResponse?.data ?? [];
  const pagination = articlesResponse?.pagination;

  const { data: products = [] } = useFindProductsQuery({});

  const { data: categories = [], isLoading: isCategoriesLoading } =
    useFindCategoriesByProductQuery(
      productFilter === "all" ? null : productFilter,
    );

  const selectedProduct = products.find(
    (product: Product) => product.id === productFilter,
  );

  const selectedCategory = categories.find(
    (category) => category.id === categoryFilter,
  );

  const selectedUserLabel = userLabels.find(
    (label) => label.id === userLabelFilter,
  );

  const hasActiveFilters =
    search.trim() !== "" ||
    productFilter !== "all" ||
    categoryFilter !== "all" ||
    userLabelFilter !== "all";

  const handleProductChange = (value: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      if (value === "all") next.delete("product");
      else next.set("product", value);

      next.delete("category");
      next.delete("page");

      return next;
    });

    setOpenProduct(false);
    setOpenCategory(false);
  };

  const handleCategoryChange = (value: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      if (value === "all") next.delete("category");
      else next.set("category", value);

      next.delete("page");
      return next;
    });

    setOpenCategory(false);
  };

  const handleUserLabelChange = (value: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      if (value === "all") next.delete("userLabelId");
      else next.set("userLabelId", value);

      next.delete("page");
      return next;
    });

    setOpenUserLabel(false);
  };

  const clearSearch = () => {
    setSearch("");
    setDebouncedSearch("");

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete("search");
        next.delete("page");
        return next;
      },
      { replace: true },
    );
  };

  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setSearchParams({});

    setOpenProduct(false);
    setOpenCategory(false);
    setOpenUserLabel(false);
  };

  const handlePageChange = (page: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      if (page <= 1) next.delete("page");
      else next.set("page", String(page));

      return next;
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderFilterTrigger = (
    icon: React.ReactNode,
    label: string,
    active: boolean,
    open: boolean,
  ) => (
    <span
      className={cn(
        "flex h-9 w-full min-w-0 items-center justify-between gap-2 rounded-lg border border-border/70 bg-background px-3 text-[13px] transition-colors duration-150 hover:border-border hover:bg-muted/30 motion-reduce:transition-none",
        active && "border-primary/30 bg-primary/5",
      )}
    >
      <span className="flex min-w-0 items-center gap-2">
        {icon}
        <span className="truncate">{label}</span>
      </span>
      <ChevronDown
        className={cn(
          "size-3.5 shrink-0 text-muted-foreground transition-transform",
          open && "rotate-180",
        )}
      />
    </span>
  );

  return (
    <div className="mx-auto w-full space-y-5 text-foreground ">
      <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8.5 shrink-0 items-center justify-center rounded-lg border border-primary/10 bg-primary/5 text-primary">
              <BookSearch
                aria-hidden="true"
                className="size-4"
                strokeWidth={1.7}
              />
            </div>

            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              Baza artykułów
            </h1>
          </div>

          <p className="max-w-xl text-[13px] leading-5  text-muted-foreground">
            Artykuły, instrukcje i gotowe odpowiedzi.
          </p>
        </div>

        <Button
          onClick={() => navigate("/articles/new")}
          className="h-9 shrink-0 gap-2 rounded-lg px-3.5 text-[13px] font-medium transition-colors motion-reduce:transition-none"
        >
          <Plus className="size-4" />
          Nowy artykuł
        </Button>
      </header>

      <section
        className="space-y-3 rounded-xl border border-border/60 bg-muted/20 p-3 sm:p-3.5"
        aria-labelledby="filters-heading"
      >
        <div className="flex items-center justify-between">
          <div
            id="filters-heading"
            className="flex items-center gap-2 text-xs font-medium text-foreground"
          >
            <SlidersHorizontal className="size-3.5 text-muted-foreground" />
            Wyszukiwanie i filtrowanie
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex min-h-8 items-center rounded-md px-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              Wyczyść filtry
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-[minmax(260px,1.7fr)_repeat(3,minmax(150px,1fr))]">
          <div className="relative min-w-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" />

            <Input
              aria-label="Szukaj artykułów"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Szukaj artykułów, produktów, kategorii..."
              className="h-9 rounded-lg border-border/70 bg-background pl-9 pr-9 text-[13px] shadow-none placeholder:text-muted-foreground focus-visible:border-primary/50 focus-visible:ring-2 focus-visible:ring-primary/15"
            />

            {search && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Wyczyść wyszukiwanie"
                className="absolute right-1.5 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          <FilterPopover
            open={openProduct}
            onOpenChange={setOpenProduct}
            trigger={
              <Button
                type="button"
                variant="ghost"
                role="combobox"
                aria-label="Filtr produktu"
                aria-expanded={openProduct}
                className="h-9 w-full min-w-0 justify-normal rounded-lg p-0 font-normal hover:bg-transparent focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                {renderFilterTrigger(
                  selectedProduct ? (
                    <span
                      className="size-2 shrink-0 rounded-full"
                      style={{
                        backgroundColor: selectedProduct.labelColor,
                      }}
                    />
                  ) : (
                    <Package className="size-3.5 shrink-0 text-muted-foreground" />
                  ),
                  selectedProduct?.name ?? "Wszystkie produkty",
                  productFilter !== "all",
                  openProduct,
                )}
              </Button>
            }
          >
            <Command>
              <CommandInput placeholder="Wyszukaj produkt..." />
              <CommandList className="max-h-[280px]">
                <CommandEmpty>Nie znaleziono produktu.</CommandEmpty>
                <CommandGroup>
                  <CommandItem
                    value="Wszystkie produkty"
                    onSelect={() => handleProductChange("all")}
                  >
                    <Package className="size-3.5 text-muted-foreground" />
                    Wszystkie produkty
                    <Check
                      className={cn(
                        "ml-auto size-4 text-primary",
                        productFilter === "all" ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </CommandItem>

                  {products.map((product: Product) => (
                    <CommandItem
                      key={product.id}
                      value={product.name}
                      onSelect={() => handleProductChange(product.id)}
                    >
                      <span
                        className="size-2 shrink-0 rounded-full"
                        style={{ backgroundColor: product.labelColor }}
                      />
                      <span className="truncate">{product.name}</span>
                      <Check
                        className={cn(
                          "ml-auto size-4 text-primary",
                          productFilter === product.id
                            ? "opacity-100"
                            : "opacity-0",
                        )}
                      />
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </FilterPopover>

          <FilterPopover
            open={openCategory}
            onOpenChange={setOpenCategory}
            trigger={
              <Button
                type="button"
                variant="ghost"
                role="combobox"
                aria-label="Filtr kategorii"
                aria-expanded={openCategory}
                disabled={productFilter === "all" || isCategoriesLoading}
                className="h-9 w-full min-w-0 justify-normal rounded-lg p-0 font-normal hover:bg-transparent focus-visible:ring-2 focus-visible:ring-primary/40 disabled:opacity-50"
              >
                {renderFilterTrigger(
                  <FolderClosed className="size-3.5 shrink-0 text-muted-foreground" />,
                  productFilter === "all"
                    ? "Wybierz produkt"
                    : isCategoriesLoading
                      ? "Ładowanie..."
                      : (selectedCategory?.name ?? "Wszystkie kategorie"),
                  categoryFilter !== "all",
                  openCategory,
                )}
              </Button>
            }
          >
            <Command>
              <CommandInput placeholder="Wyszukaj kategorię..." />
              <CommandList className="max-h-[280px]">
                <CommandEmpty>Nie znaleziono kategorii.</CommandEmpty>
                <CommandGroup>
                  <CommandItem
                    value="Wszystkie kategorie"
                    onSelect={() => handleCategoryChange("all")}
                  >
                    <FolderClosed className="size-3.5 text-muted-foreground" />
                    Wszystkie kategorie
                    <Check
                      className={cn(
                        "ml-auto size-4 text-primary",
                        categoryFilter === "all" ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </CommandItem>

                  {categories.map((category) => (
                    <CommandItem
                      key={category.id}
                      value={category.name}
                      onSelect={() => handleCategoryChange(category.id)}
                    >
                      <span className="truncate">{category.name}</span>
                      <Check
                        className={cn(
                          "ml-auto size-4 text-primary",
                          categoryFilter === category.id
                            ? "opacity-100"
                            : "opacity-0",
                        )}
                      />
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </FilterPopover>

          <FilterPopover
            open={openUserLabel}
            onOpenChange={setOpenUserLabel}
            trigger={
              <Button
                type="button"
                variant="ghost"
                role="combobox"
                aria-label="Filtr etykiety"
                aria-expanded={openUserLabel}
                className="h-9 w-full min-w-0 justify-normal rounded-lg p-0 font-normal hover:bg-transparent focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                {renderFilterTrigger(
                  <Flag className="size-3.5 shrink-0 text-muted-foreground" />,
                  selectedUserLabel?.name ?? "Wszystkie etykiety",
                  userLabelFilter !== "all",
                  openUserLabel,
                )}
              </Button>
            }
          >
            <Command>
              <CommandInput placeholder="Wyszukaj etykietę..." />
              <CommandList className="max-h-[280px]">
                <CommandEmpty>Nie znaleziono etykiety.</CommandEmpty>
                <CommandGroup>
                  <CommandItem
                    value="Wszystkie etykiety"
                    onSelect={() => handleUserLabelChange("all")}
                  >
                    <Flag className="size-3.5 text-muted-foreground" />
                    Wszystkie etykiety
                    <Check
                      className={cn(
                        "ml-auto size-4 text-primary",
                        userLabelFilter === "all" ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </CommandItem>

                  {userLabels.map((label) => (
                    <CommandItem
                      key={label.id}
                      value={label.name}
                      onSelect={() => handleUserLabelChange(label.id)}
                    >
                      <Flag
                        className={cn(
                          "size-3.5 shrink-0",
                          getUserLabelColor(label.color)
                            .className.split(" ")
                            .find((className) => className.startsWith("text-")),
                        )}
                      />
                      <span className="truncate">{label.name}</span>
                      <Check
                        className={cn(
                          "ml-auto size-4 text-primary",
                          userLabelFilter === label.id
                            ? "opacity-100"
                            : "opacity-0",
                        )}
                      />
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </FilterPopover>
        </div>

        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="mr-0.5 text-[11px] text-muted-foreground">
              Aktywne filtry:
            </span>

            {search.trim() && (
              <button
                type="button"
                onClick={clearSearch}
                className="group inline-flex min-h-7 max-w-[220px] items-center gap-1.5 rounded-md border border-border/70 bg-muted/30 px-2.5 text-xs text-foreground transition-colors hover:bg-muted"
              >
                <Search className="size-3 shrink-0 text-muted-foreground" />
                <span className="truncate">{search.trim()}</span>
                <X className="size-3 shrink-0 text-muted-foreground group-hover:text-foreground" />
              </button>
            )}

            {productFilter !== "all" && (
              <button
                type="button"
                onClick={() => handleProductChange("all")}
                className="group inline-flex min-h-7 max-w-[220px] items-center gap-1.5 rounded-md border border-border/70 bg-muted/30 px-2.5 text-xs text-foreground transition-colors hover:bg-muted"
              >
                {selectedProduct && (
                  <span
                    className="size-2 shrink-0 rounded-full"
                    style={{
                      backgroundColor: selectedProduct.labelColor,
                    }}
                  />
                )}
                <span className="truncate">
                  {selectedProduct?.name ?? "Produkt"}
                </span>
                <X className="size-3 shrink-0 text-muted-foreground group-hover:text-foreground" />
              </button>
            )}

            {categoryFilter !== "all" && (
              <button
                type="button"
                onClick={() => handleCategoryChange("all")}
                className="group inline-flex min-h-7 max-w-[220px] items-center gap-1.5 rounded-md border border-border/70 bg-muted/30 px-2.5 text-xs text-foreground transition-colors hover:bg-muted"
              >
                <FolderClosed className="size-3 shrink-0 text-muted-foreground" />
                <span className="truncate">
                  {selectedCategory?.name ?? "Kategoria"}
                </span>
                <X className="size-3 shrink-0 text-muted-foreground group-hover:text-foreground" />
              </button>
            )}

            {userLabelFilter !== "all" && (
              <button
                type="button"
                onClick={() => handleUserLabelChange("all")}
                className={cn(
                  "group inline-flex min-h-7 max-w-[220px] items-center gap-1.5 rounded-md border px-2.5 text-xs transition-colors",
                  getUserLabelColor(selectedUserLabel?.color ?? "blue")
                    .className,
                )}
              >
                <Flag className="size-3 shrink-0" />
                <span className="truncate font-medium">
                  {selectedUserLabel?.name ?? "Nieznana etykieta"}
                </span>
                <X className="size-3 shrink-0 opacity-60 group-hover:opacity-100" />
              </button>
            )}
          </div>
        )}
      </section>

      <section className="space-y-3" aria-labelledby="articles-heading">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <h2
              id="articles-heading"
              className="text-sm font-semibold tracking-tight"
            >
              Artykuły
            </h2>

            {!isArticlesLoading && pagination && (
              <span className="inline-flex h-6 min-w-7 items-center justify-center rounded-md bg-muted/70 px-2 text-xs font-medium tabular-nums text-muted-foreground">
                {pagination.total}
              </span>
            )}
          </div>

          {!isArticlesLoading && pagination && pagination.total > 0 && (
            <p className="text-xs tabular-nums text-muted-foreground">
              Wyświetlono{" "}
              <span className="font-medium text-foreground">
                {(pagination.page - 1) * pagination.limit + 1}–
                {Math.min(pagination.page * pagination.limit, pagination.total)}
              </span>{" "}
              z {pagination.total} {pluralizeArticles(pagination.total)}
            </p>
          )}
        </div>

        {isArticlesLoading ? (
          <div
            aria-busy="true"
            role="status"
            aria-label="Ładowanie artykułów"
            className="overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm"
          >
            <div className="hidden grid-cols-[minmax(0,1fr)_160px_210px_90px] gap-4 border-b border-border/60 bg-muted/30 px-4 py-2.5 text-xs text-muted-foreground lg:grid lg:px-5">
              <span>Artykuł</span>
              <span>Produkt</span>
              <span>Weryfikacja</span>
              <span>Warianty</span>
            </div>

            <div className="divide-y divide-border/50">
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="grid min-h-12 grid-cols-1 items-center gap-2 px-4 py-3 sm:px-4 lg:grid-cols-[minmax(0,1fr)_160px_210px_90px] lg:gap-4 lg:px-5 lg:py-0"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="size-3.5 shrink-0 motion-safe:animate-pulse rounded bg-muted" />
                    <div className="h-3 w-1/3 motion-safe:animate-pulse rounded bg-muted" />
                  </div>
                  <div className="hidden h-3 w-24 motion-safe:animate-pulse rounded bg-muted lg:block" />
                  <div className="hidden h-5 w-28 motion-safe:animate-pulse rounded-md bg-muted lg:block" />
                  <div className="hidden h-3 w-10 motion-safe:animate-pulse rounded bg-muted lg:block" />
                </div>
              ))}
            </div>
          </div>
        ) : articles.length === 0 ? (
          <div className="flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-border/60 bg-card shadow-sm px-6 py-8 text-center">
            <div className="mb-3 flex size-10 items-center justify-center rounded-xl border border-border/60 bg-muted/40">
              <Search className="size-4 text-muted-foreground" />
            </div>

            <h3 className="text-sm font-semibold tracking-tight">
              Nie znaleziono artykułów
            </h3>

            <p className="mt-2 max-w-sm text-xs leading-5 text-muted-foreground">
              Zmień kryteria wyszukiwania lub usuń filtry, aby zobaczyć dostępne
              artykuły.
            </p>

            {hasActiveFilters && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="mt-4 h-9 rounded-lg px-3 text-xs"
              >
                Wyczyść filtry
              </Button>
            )}
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm">
            <div className="hidden grid-cols-[minmax(0,1fr)_160px_210px_90px] items-center gap-4 border-b border-border/60 bg-muted/30 px-4 py-2.5 text-xs font-medium text-muted-foreground lg:grid lg:px-5">
              <span>Artykuł</span>
              <span>Produkt</span>
              <span>Weryfikacja</span>
              <span>Warianty</span>
            </div>

            <div className="divide-y divide-border/50">
              {articles.map((article: Article) => {
                const variantsCount = article.responseVariantsCount ?? 0;

                return (
                  <Link
                    key={article.id}
                    to={`/articles/${article.id}`}
                    className="group block outline-none transition-colors duration-150 hover:bg-muted/30 focus-visible:bg-muted/40 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/50 motion-reduce:transition-none"
                  >
                    <div className="grid min-h-12 grid-cols-1 items-center gap-2 px-4 py-3 sm:px-4 lg:grid-cols-[minmax(0,1fr)_160px_210px_90px] lg:gap-4 lg:px-5 lg:py-0">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="flex size-6 shrink-0 items-center justify-center"
                        >
                          <ArticleMarker marker={article.importantMarker} />
                        </span>

                        <div className="min-w-0 flex-1 py-1">
                          <span
                            className="block break-words text-[13px] font-medium leading-5 tracking-[-0.01em] text-foreground transition-colors group-hover:text-primary lg:truncate"
                            title={article.title}
                          >
                            {article.title}
                          </span>
                          {article.category && (
                            <span
                              className="mt-0.5 block truncate text-[11px] leading-4 text-muted-foreground"
                              title={article.category.name}
                            >
                              {article.category.name}
                            </span>
                          )}
                          {article.importantMarker && (
                            <span className="sr-only">
                              {article.importantMarker === "star"
                                ? "Wyróżniony artykuł"
                                : article.importantMarker === "pin"
                                  ? "Przypięty artykuł"
                                  : "Artykuł oznaczony ostrzeżeniem"}
                            </span>
                          )}
                        </div>

                        <div className="ml-auto hidden shrink-0 items-center gap-2 sm:flex lg:hidden">
                          <ArticleStatus article={article} />
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pl-9 text-[11px] text-muted-foreground lg:hidden">
                        <span className="flex min-w-0 items-center gap-1.5">
                          <Package className="size-3 shrink-0" />
                          <span className="max-w-[160px] truncate">
                            {article.product?.name ?? "Nieznany produkt"}
                          </span>
                        </span>

                        {article.attachmentsCount != null &&
                          article.attachmentsCount > 0 && (
                            <span
                              className="flex items-center gap-1"
                              title="Artykuł zawiera załączniki"
                            >
                              <Paperclip className="size-3 shrink-0" />
                              <span>Załączniki</span>
                            </span>
                          )}

                        <span className="flex items-center gap-1">
                          <ListChecks className="size-3 shrink-0" />
                          <span>
                            {variantsCount} {pluralizeVariants(variantsCount)}
                          </span>
                        </span>

                        <div className="sm:hidden">
                          <ArticleStatus article={article} />
                        </div>
                      </div>

                      <div className="hidden min-w-0 items-center gap-2 text-[13px] text-muted-foreground lg:flex">
                        <Package className="size-3 shrink-0 text-muted-foreground/65" />
                        <span className="truncate">
                          {article.product?.name ?? "Nieznany produkt"}
                        </span>
                      </div>

                      <div className="hidden min-w-0 items-center gap-2 lg:flex">
                        <ArticleStatus article={article} />
                      </div>

                      <div className="hidden min-w-0 items-center gap-2 text-[13px] text-muted-foreground lg:flex">
                        <ListChecks className="size-3.5 shrink-0 text-muted-foreground/70" />
                        <span className="tabular-nums">{variantsCount}</span>
                        <ChevronRight className="ml-auto size-3.5 shrink-0 text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transform-none motion-reduce:transition-none" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {!isArticlesLoading && pagination && pagination.total > 0 && (
        <footer className="flex flex-col justify-between gap-4 pt-1 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            Strona{" "}
            <span className="font-medium tabular-nums text-foreground">
              {pagination.page}
            </span>{" "}
            z{" "}
            <span className="font-medium tabular-nums text-foreground">
              {pagination.totalPages}
            </span>
          </p>

          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!pagination.hasPreviousPage}
              onClick={() => handlePageChange(pagination.page - 1)}
              className="h-8 rounded-lg border-border/70 px-3 text-xs shadow-none"
            >
              <ChevronLeft className="mr-1 size-3.5" />
              Poprzednia
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={!pagination.hasNextPage}
              onClick={() => handlePageChange(pagination.page + 1)}
              className="h-8 rounded-lg border-border/70 px-3 text-xs shadow-none"
            >
              Następna
              <ChevronRight className="ml-1 size-3.5" />
            </Button>
          </div>
        </footer>
      )}
    </div>
  );
}
