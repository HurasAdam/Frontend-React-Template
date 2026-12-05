/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { FileQuestion, Loader2, Pencil } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

export interface IEditFaqDescriptionFormData {
  description: string;
}

type Props = {
  open: boolean;
  closeOnOutsideClick?: boolean;
  description: string;
  isPending: boolean;
  onClose: () => void;
  onSave: (payload: { description: string }) => Promise<unknown>;
};

const MAX_DESCRIPTION_LENGTH = 500;

export const EditFaqDescriptionModal = ({
  open,
  closeOnOutsideClick,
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
    formState: { isDirty, isSubmitting },
  } = useForm<IEditFaqDescriptionFormData>({
    defaultValues: {
      description,
    },
  });

  const currentDescription = watch("description") ?? "";
  const isSaving = isPending || isSubmitting;

  useEffect(() => {
    reset({
      description,
    });
  }, [description, reset]);

  const handleClose = () => {
    if (isSaving) return;

    reset({
      description,
    });

    onClose();
  };

  const onSubmit = async (data: IEditFaqDescriptionFormData) => {
    await onSave({ description: data.description });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) handleClose();
      }}
    >
      <DialogContent
        {...(!closeOnOutsideClick
          ? {
              onPointerDownOutside: (event) => {
                event.preventDefault();
              },
            }
          : {})}
        className="max-h-[90vh] gap-0 overflow-x-hidden overflow-y-auto rounded-[24px] border border-border/70 bg-card p-0 shadow-[0_32px_80px_-32px_oklch(0.2_0.04_265/0.35)] sm:max-w-[580px]"
      >
        {/* Header */}
        <div className="relative border-b border-border/60 bg-linear-to-br from-violet-500/10 to-transparent px-8 pb-6 pt-7">
          <DialogHeader className="text-left">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm">
                <FileQuestion className="size-[18px]" />
              </div>

              <DialogTitle className="text-[23px] font-semibold leading-tight tracking-[-0.025em]">
                Edytuj opis sekcji FAQ
              </DialogTitle>
            </div>
          </DialogHeader>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="px-8 py-7">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="faq-description"
                className="text-[13px] font-medium text-foreground"
              >
                Opis sekcji
              </label>

              <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">
                {currentDescription.length}/{MAX_DESCRIPTION_LENGTH}
              </span>
            </div>

            <Textarea
              id="faq-description"
              placeholder="Opisz krótko, jakie zagadnienia obejmuje ta sekcja FAQ..."
              disabled={isSaving}
              maxLength={MAX_DESCRIPTION_LENGTH}
              className="min-h-[140px] max-h-[280px] resize-y rounded-xl border-border/70 bg-background/60 px-4 py-3.5 text-sm leading-6 shadow-none transition-colors placeholder:text-muted-foreground/70 focus-visible:border-primary/50 focus-visible:ring-primary/15"
              {...register("description")}
            />

            <p className="text-xs leading-5 text-muted-foreground">
              Opis pomaga pracownikom szybko zorientować się, jakich pytań i
              odpowiedzi mogą szukać w tej sekcji.
            </p>
          </div>

          {/* Footer */}
          <div className="-mx-8 -mb-7 mt-7 flex justify-end gap-3 border-t border-border/60 bg-muted/30 px-8 py-5">
            <Button
              type="button"
              variant="ghost"
              size="lg"
              className="rounded-xl"
              disabled={isSaving}
              onClick={handleClose}
            >
              Anuluj
            </Button>

            <Button
              type="submit"
              size="lg"
              className="gap-2 rounded-xl px-6"
              disabled={isSaving || !isDirty}
            >
              {isSaving ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Zapisywanie...
                </>
              ) : (
                <>
                  <Pencil className="size-4" />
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
