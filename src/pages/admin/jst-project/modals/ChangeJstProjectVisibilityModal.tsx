/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { Eye, EyeOff, Globe, Info, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Props = {
  open: boolean;
  isPublic: boolean;
  projectName: string;
  isPending: boolean;
  onClose: () => void;
  onConfirm: () => Promise<unknown>;
};

export const ChangeJstProjectVisibilityModal = ({
  open,
  isPublic,
  projectName,
  isPending,
  onClose,
  onConfirm,
}: Props) => {
  const title = isPublic ? "Ukryj projekt JST" : "Opublikuj projekt JST";

  const description = isPublic
    ? "Projekt przestanie być publicznie dostępny, ale jego dane pozostaną zachowane."
    : "Projekt zostanie udostępniony publicznie.";

  const Icon = isPublic ? EyeOff : Globe;

  const handleClose = () => {
    if (isPending) return;

    onClose();
  };

  const handleConfirm = async () => {
    await onConfirm();
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) handleClose();
      }}
    >
      <DialogContent
        onInteractOutside={(event) => {
          if (isPending) event.preventDefault();
        }}
        onEscapeKeyDown={(event) => {
          if (isPending) event.preventDefault();
        }}
        className="
          gap-0 overflow-hidden
          rounded-[24px] border border-border/70 bg-card p-0
          shadow-[0_32px_80px_-32px_oklch(0.2_0.04_265/0.35)]
          sm:max-w-[520px]
        "
      >
        {/* Header */}
        <div
          className="
            border-b border-border/60
            bg-linear-to-br from-violet-500/10 to-transparent
            px-8 pb-6 pt-7
          "
        >
          <DialogHeader className="text-left">
            <div className="flex items-start gap-3">
              <div
                className="
                  flex size-10 shrink-0 items-center justify-center
                  rounded-xl bg-violet-600 text-white shadow-sm
                "
              >
                <Icon className="size-[19px]" />
              </div>

              <div className="min-w-0 flex-1">
                <DialogTitle
                  className="
                    text-[23px] font-semibold leading-tight
                    tracking-[-0.025em]
                  "
                >
                  {title}
                </DialogTitle>

                <DialogDescription
                  className="
                    mt-1.5 text-[13px] leading-5
                    text-muted-foreground
                  "
                >
                  {description}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
        </div>

        {/* Content */}
        <div className="space-y-5 px-8 py-7">
          <div>
            <p className="text-[13px] font-medium text-foreground">
              Projekt, którego dotyczy zmiana
            </p>

            <p className="mt-0.5 text-xs text-muted-foreground">
              Operacja zostanie wykonana dla wybranego projektu JST.
            </p>
          </div>

          {/* Project information */}
          <div
            className="
              flex items-center gap-3.5 rounded-xl border
              border-border/70 bg-background px-4 py-3.5
            "
          >
            <div
              className="
                flex size-9 shrink-0 items-center justify-center
                rounded-lg bg-muted/70 text-muted-foreground
              "
            >
              <Icon className="size-[19px]" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium leading-5 text-foreground">
                Projekt JST
              </p>

              <p className="mt-1 truncate text-xs text-muted-foreground">
                {projectName}
              </p>
            </div>
          </div>

          {/* Information */}
          <div
            className="
              flex items-start gap-2.5 rounded-xl
              bg-muted/50 px-4 py-3
            "
          >
            <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />

            <p className="text-xs leading-5 text-muted-foreground">
              {isPublic
                ? "Ukrycie projektu wyłącza jego publiczną widoczność. Możesz go ponownie opublikować w dowolnym momencie."
                : "Po publikacji projekt będzie publicznie dostępny."}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div
          className="
            flex justify-end gap-3 border-t border-border/60
            bg-muted/30 px-8 py-5
          "
        >
          <Button
            type="button"
            variant="ghost"
            size="lg"
            className="rounded-xl"
            disabled={isPending}
            onClick={handleClose}
          >
            Anuluj
          </Button>

          <Button
            type="button"
            size="lg"
            className="min-w-[155px] gap-2 rounded-xl px-6"
            disabled={isPending}
            onClick={handleConfirm}
          >
            {isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Zapisywanie...
              </>
            ) : (
              <>
                {isPublic ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}

                {isPublic ? "Ukryj projekt" : "Publikuj projekt"}
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
