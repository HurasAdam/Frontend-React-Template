/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2, Pencil } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

import {
  updateJstProjectNameSchema,
  type UpdateJstProjectNamePayload,
} from "../validation/update-name";

type Props = {
  open: boolean;
  currentName: string;
  isPending: boolean;
  onClose: () => void;
  onSubmit: (values: UpdateJstProjectNamePayload) => Promise<unknown>;
};

export const EditJstProjectNameModal = ({
  open,
  currentName,
  isPending,
  onClose,
  onSubmit,
}: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isValid },
  } = useForm<UpdateJstProjectNamePayload>({
    resolver: zodResolver(updateJstProjectNameSchema),
    defaultValues: {
      name: currentName,
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (open) {
      reset({ name: currentName });
    }
  }, [open, currentName, reset]);

  const handleClose = () => {
    if (isPending) return;

    onClose();
  };

  const handleFormSubmit = async (values: UpdateJstProjectNamePayload) => {
    await onSubmit(values);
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
            px-7 pb-6 pt-7 sm:px-8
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
                <Pencil className="size-[19px]" />
              </div>

              <div className="min-w-0 flex-1">
                <DialogTitle
                  className="
                    text-[22px] font-semibold leading-tight
                    tracking-[-0.025em]
                  "
                >
                  Zmień nazwę projektu
                </DialogTitle>

                <DialogDescription
                  className="
                    mt-1.5 text-[13px] leading-5
                    text-muted-foreground
                  "
                >
                  Wprowadź nową nazwę dla tego projektu.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <div className="space-y-5 px-7 py-6 sm:px-8">
            <div className="space-y-2">
              <label
                htmlFor="project-name"
                className="text-[13px] font-semibold text-foreground"
              >
                Nazwa projektu
              </label>

              <Input
                id="project-name"
                placeholder="np. Olsztyn"
                autoFocus
                className="mt-1"
                disabled={isPending}
                aria-invalid={!!errors.name}
                {...register("name")}
              />

              {errors.name ? (
                <p className="text-xs text-destructive">
                  {errors.name.message}
                </p>
              ) : (
                <div className="space-y-2.5 pt-2">
                  <p className="text-xs font-medium text-muted-foreground">
                    Wymagania dotyczące nazwy:
                  </p>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Check className="size-3.5 shrink-0 text-emerald-600" />
                      <span>Od 2 do 255 znaków</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Check className="size-3.5 shrink-0 text-emerald-600" />
                      <span>Musi być unikalna wśród projektów JST</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div
            className="
              flex justify-end gap-3 border-t border-border/60
              bg-muted/20 px-7 py-5 sm:px-8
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
              type="submit"
              size="lg"
              className="min-w-[145px] rounded-xl px-6"
              disabled={isPending || !isDirty || !isValid}
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  Zapisywanie...
                </>
              ) : (
                "Zapisz zmiany"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
