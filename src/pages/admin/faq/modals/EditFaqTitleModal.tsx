/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { FileQuestion, Loader2, Pencil, Type } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface IEditFaqTitleFormData {
  title: string;
}

type Props = {
  open: boolean;
  closeOnOutsideClick?: boolean;
  title: string;
  isPending: boolean;
  onClose: () => void;
  onSave: (data: IEditFaqTitleFormData) => Promise<unknown>;
};

export const EditFaqTitleModal = ({
  open,
  closeOnOutsideClick,
  title,
  isPending,
  onClose,
  onSave,
}: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<IEditFaqTitleFormData>({
    defaultValues: {
      title,
    },
  });

  const currentTitle = watch("title");

  useEffect(() => {
    reset({
      title,
    });
  }, [title, reset]);

  const onSubmit = async (data: IEditFaqTitleFormData) => {
    await onSave({ title: data.title });
    reset();
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          reset({
            title,
          });

          onClose();
        }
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
        className="max-h-[90vh] gap-0 overflow-x-hidden overflow-y-auto rounded-[24px] border border-border/70 bg-card p-0 shadow-[0_32px_80px_-32px_oklch(0.2_0.04_265/0.35)] sm:max-w-[520px]"
      >
        {/* Header */}
        <div className="relative border-b border-border/60 bg-linear-to-br from-violet-500/10 to-transparent px-8 pb-6 pt-7">
          <DialogHeader className="text-left">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm">
                <Type className="size-[18px]" />
              </div>

              <span className="text-[23px] font-semibold leading-tight tracking-[-0.025em]">
                Edytuj nazwę sekcji FAQ
              </span>
            </div>
          </DialogHeader>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="px-8 py-7">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="faq-title"
                className="text-[13px] font-medium text-foreground"
              >
                Nazwa sekcji
              </label>

              <span className="text-[11px] tabular-nums text-muted-foreground">
                {currentTitle?.length ?? 0}/120
              </span>
            </div>

            <Input
              id="faq-title"
              autoFocus
              placeholder="Np. Rozliczanie godzin"
              className={cn(
                "h-12 rounded-xl bg-background/60 text-sm",
                errors.title &&
                  "border-destructive focus-visible:ring-destructive/30",
              )}
              maxLength={120}
              {...register("title", {
                required: "Nazwa sekcji jest wymagana.",
                validate: (value) =>
                  value.trim().length > 0 || "Nazwa sekcji nie może być pusta.",
                maxLength: {
                  value: 120,
                  message: "Nazwa może mieć maksymalnie 120 znaków.",
                },
              })}
            />

            {errors.title ? (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            ) : (
              <p className="text-xs leading-5 text-muted-foreground">
                Wybierz krótką i czytelną nazwę, która pozwoli pracownikom łatwo
                rozpoznać temat sekcji FAQ.
              </p>
            )}
          </div>

          {/* Preview */}
          <div className="mt-6 w-full min-w-0 rounded-2xl border border-border/60 bg-muted/30 px-4 py-3.5">
            <div className="flex w-full min-w-0 items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-background text-muted-foreground">
                <FileQuestion className="size-4" />
              </div>

              <div className="w-0 min-w-0 flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  Podgląd nazwy sekcji
                </p>

                <p className="mt-1 whitespace-normal text-sm font-medium leading-5 text-foreground [overflow-wrap:anywhere]">
                  {currentTitle?.trim() || "Nazwa sekcji FAQ"}
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="-mx-8 -mb-7 mt-7 flex justify-end gap-3 border-t border-border/60 bg-muted/30 px-8 py-5">
            <Button
              type="button"
              variant="ghost"
              size="lg"
              className="rounded-xl"
              onClick={() => {
                reset({
                  title,
                });
                onClose();
              }}
            >
              Anuluj
            </Button>

            <Button
              type="submit"
              size="lg"
              className="gap-2 rounded-xl px-6"
              disabled={isPending || !isDirty}
            >
              {isPending ? (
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
