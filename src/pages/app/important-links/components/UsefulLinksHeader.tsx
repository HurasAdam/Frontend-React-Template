import { FolderPlus, Link, Plus } from "lucide-react";

import { Button } from "../../../../components/ui/button";

interface UsefulLinksHeaderProps {
  openAddLink: () => void;
  openAddCategory: () => void;
}

export const UsefulLinksHeader = ({
  openAddLink,
  openAddCategory,
}: UsefulLinksHeaderProps) => {
  return (
    <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8.5 shrink-0 items-center justify-center rounded-lg border border-primary/10 bg-primary/5 text-primary">
            <Link aria-hidden="true" className="size-4" strokeWidth={1.7} />
          </div>

          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            Przydatne linki
          </h1>
        </div>

        <p className="max-w-xl text-[13px] leading-5 text-muted-foreground">
          Materiały i odnośniki przydatne w codziennej pracy.
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={openAddCategory}
          className="h-9 shrink-0 gap-2 rounded-lg px-3.5 text-[13px] font-medium transition-colors motion-reduce:transition-none"
        >
          <FolderPlus className="size-4" />
          <span className="hidden sm:inline">Nowa kategoria</span>
          <span className="sm:hidden">Kategoria</span>
        </Button>

        <Button
          type="button"
          onClick={openAddLink}
          className="h-9 shrink-0 gap-2 rounded-lg px-3.5 text-[13px] font-medium transition-colors motion-reduce:transition-none"
        >
          <Plus className="size-4" />
          Dodaj link
        </Button>
      </div>
    </header>
  );
};
