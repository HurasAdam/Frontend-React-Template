/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, Check, Loader2, Pencil } from "lucide-react";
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
import { Textarea } from "@/components/ui/textarea";

import {
  updateJstProjectDescriptionSchema,
  type UpdateJstProjectDescriptionPayload,
} from "../validation/update-description";

type Props = {
  open: boolean;
  description: string;
  isPending: boolean;
  onClose: () => void;
  onSave: (payload: UpdateJstProjectDescriptionPayload) => Promise<unknown>;
};

const MAX_DESCRIPTION_LENGTH = 400;

export const EditJstProjectDescriptionModal = ({
  open,
  description,
  isPending,
  onClose,
  onSave,
}: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty, isValid },
  } = useForm<UpdateJstProjectDescriptionPayload>({
    resolver: zodResolver(updateJstProjectDescriptionSchema),
    defaultValues: {
      description,
    },
    mode: "onChange",
  });

  const currentDescription = watch("description") ?? "";

  useEffect(() => {
    if (open) {
      reset({ description });
    }
  }, [open, description, reset]);

  const handleClose = () => {
    if (isPending) return;

    onClose();
  };

  const handleFormSubmit = async (
    values: UpdateJstProjectDescriptionPayload,
  ) => {
    await onSave(values);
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
          max-h-[90vh] gap-0 overflow-x-hidden overflow-y-auto
          rounded-[24px] border border-border/70 bg-card p-0
          shadow-[0_32px_80px_-32px_oklch(0.2_0.04_265/0.35)]
          sm:max-w-[580px]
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
                <Building2 className="size-[19px]" />
              </div>

              <div className="min-w-0 flex-1">
                <DialogTitle
                  className="
                    text-[22px] font-semibold leading-tight
                    tracking-[-0.025em]
                  "
                >
                  Edytuj opis projektu
                </DialogTitle>

                <DialogDescription
                  className="
                    mt-1.5 text-[13px] leading-5
                    text-muted-foreground
                  "
                >
                  Dodaj ważne informacje dotyczące obsługi tego JST.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <div className="space-y-3 px-7 py-6 sm:px-8">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="jst-project-description"
                className="text-[13px] font-semibold text-foreground"
              >
                Informacje o projekcie
              </label>

              <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">
                {currentDescription.length}/{MAX_DESCRIPTION_LENGTH}
              </span>
            </div>

            <Textarea
              id="jst-project-description"
              placeholder={
                "Np. adres portalu logowania szkół, dane JST, dodatkowe ustalenia lub ważne wskazówki..."
              }
              disabled={isPending}
              maxLength={MAX_DESCRIPTION_LENGTH}
              aria-invalid={!!errors.description}
              className="
                min-h-[140px] max-h-[280px] resize-y
                rounded-xl border-border/70 bg-background/60
                px-4 py-3.5 text-sm leading-6 shadow-none
                transition-colors
                placeholder:text-muted-foreground/70
                focus-visible:border-primary/50
                focus-visible:ring-primary/15
              "
              {...register("description")}
            />

            {errors.description ? (
              <p className="text-xs text-destructive">
                {errors.description.message}
              </p>
            ) : (
              <div className="space-y-2.5 pt-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Wskazówki:
                </p>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Check className="size-3.5 shrink-0 text-emerald-600" />
                    <span>Od 3 do 400 znaków</span>
                  </div>
                </div>
              </div>
            )}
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
                <>
                  <Pencil className="mr-2 size-4" />
                  Zapisz zmiany
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
