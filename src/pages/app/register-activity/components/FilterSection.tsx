import { Search, X } from "lucide-react";

import { Input } from "../../../../components/ui/input";
import { cn } from "../../../../lib/utils";
import { ActiveFilterChips } from "./ActiveFilterChips";
import { ProductFilterCombobox } from "./ProductFilterCombobox";

export function FilterSection({
  search,
  setSearch,
  products,
  selectedProduct,
  setSelectedProduct,
  counts,
  hasActiveFilters,
  clearFilters,
}) {
  return (
    <section className="mb-7" aria-label="Filtrowanie tematów">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* Search */}
        <div className="relative w-full sm:max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            placeholder="Szukaj tematów..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Szukaj tematów"
            className="h-10 rounded-xl pl-9"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Wyczyść wyszukiwanie"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        {/* Product filter */}
        <div className="w-full sm:w-[230px] sm:shrink-0">
          <ProductFilterCombobox
            products={products}
            selected={selectedProduct}
            onSelect={setSelectedProduct}
            counts={counts}
          />
        </div>

        {/* Clear filters */}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className={cn(
              "flex h-8 shrink-0 items-center justify-center gap-1.5",
              "rounded-lg px-2 text-xs font-normal",
              "text-muted-foreground transition-colors",
              "hover:text-foreground",
            )}
          >
            <X className="size-3.5" />
            Wyczyść filtry
          </button>
        )}
      </div>

      {/* Active filters */}
      {hasActiveFilters && (
        <ActiveFilterChips
          products={products}
          selectedProduct={selectedProduct}
          search={search}
          onClearProduct={() => setSelectedProduct("all")}
          onClearSearch={() => setSearch("")}
        />
      )}
    </section>
  );
}
