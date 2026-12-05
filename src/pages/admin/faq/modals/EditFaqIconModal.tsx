/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { Check, CircleHelp, Loader2, Save, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";

import { cn } from "@/lib/utils";
import { faqIconOptions } from "../../../../constants/faq-icos";

type FormData = {
  iconKey: string;
};

type Props = {
  open: boolean;
  isPending: boolean;
  iconKey: string;
  onClose: () => void;
  onSave: (data: FormData) => Promise<unknown>;
};

export const EditFaqIconModal = ({
  open,
  isPending,
  iconKey,
  onClose,
  onSave,
}: Props) => {
  const form = useForm<FormData>({
    defaultValues: {
      iconKey,
    },
  });

  const selectedIcon = form.watch("iconKey");
  const isSaving = isPending || form.formState.isSubmitting;
  const isDirty = form.formState.isDirty;

  // Aktualnie zapisana ikona FAQ — niezależna od wyboru w formularzu.
  const currentOption = faqIconOptions.find(({ name }) => name === iconKey);

  const CurrentIcon = currentOption?.icon ?? CircleHelp;

  useEffect(() => {
    form.reset({
      iconKey,
    });
  }, [iconKey, form]);

  const handleClose = () => {
    if (isSaving) return;

    form.reset({
      iconKey,
    });

    onClose();
  };

  const handleSubmit = async (data: FormData) => {
    await onSave(data);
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
          if (isSaving) {
            event.preventDefault();
          }
        }}
        onEscapeKeyDown={(event) => {
          if (isSaving) {
            event.preventDefault();
          }
        }}
        className="
          flex max-h-[90dvh] w-[calc(100%-2rem)] flex-col gap-0 overflow-hidden
          rounded-[24px] border border-border/70 bg-card p-0
          shadow-[0_32px_80px_-32px_oklch(0.2_0.04_265/0.35)]
          sm:max-w-[600px]
        "
      >
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex min-h-0 flex-1 flex-col overflow-hidden"
          >
            {/* Header */}
            <div
              className="
                relative shrink-0 border-b border-border/60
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
                    <Sparkles className="size-[19px]" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <DialogTitle
                      className="
                        text-[22px] font-semibold leading-tight
                        tracking-[-0.025em]
                      "
                    >
                      Zmień ikonę sekcji FAQ
                    </DialogTitle>

                    <p className="mt-1.5 text-[13px] leading-5 text-muted-foreground">
                      Wybierz ikonę, która najlepiej pasuje do zawartości
                      sekcji.
                    </p>
                  </div>
                </div>
              </DialogHeader>
            </div>

            {/* Content */}
            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-7 py-6 sm:px-8">
              {/* Current icon */}
              <div
                className="
                  flex items-center justify-between gap-4
                  rounded-xl border border-border/70 bg-background/90
                  px-4 py-3.5
                "
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className="
                      flex size-10 shrink-0 items-center justify-center
                      rounded-xl border border-primary/20
                      bg-primary/[0.07] text-primary
                    "
                  >
                    <CurrentIcon className="size-[19px]" />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold">
                      Aktualna ikona
                    </p>
                  </div>
                </div>
              </div>

              {/* Icon selection */}
              <section className="space-y-4 ">
                <div>
                  <h3 className="text-sm font-semibold tracking-tight">
                    Dostępne ikony
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Kliknij ikonę, aby zmienić symbol sekcji FAQ.
                  </p>
                </div>

                <FormField
                  control={form.control}
                  name="iconKey"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <div className="rounded-xl border border-border/70 bg-background/90 p-4">
                          <div className="grid grid-cols-6 gap-2.5 sm:grid-cols-8">
                            {faqIconOptions.map(
                              ({ name, icon: Icon, label }) => {
                                const isSelected = field.value === name;

                                return (
                                  <button
                                    key={name}
                                    type="button"
                                    disabled={isSaving}
                                    title={label}
                                    aria-label={label}
                                    aria-pressed={isSelected}
                                    onClick={() => field.onChange(name)}
                                    className={cn(
                                      "group relative flex size-11 items-center justify-center rounded-xl border",
                                      "transition-colors duration-150",
                                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2",
                                      isSelected
                                        ? "border-primary/50 bg-primary/[0.09] text-primary"
                                        : "border-transparent bg-muted/85 text-muted-foreground hover:border-border hover:bg-card hover:text-foreground",
                                      "disabled:pointer-events-none disabled:opacity-50",
                                    )}
                                  >
                                    <Icon className="size-[19px]" />

                                    {isSelected && (
                                      <span
                                        className="
                                          absolute -right-1 -top-1
                                          flex size-4 items-center justify-center
                                          rounded-full border-2 border-card
                                          bg-primary text-primary-foreground
                                        "
                                      >
                                        <Check className="size-2" />
                                      </span>
                                    )}
                                  </button>
                                );
                              },
                            )}
                          </div>
                        </div>
                      </FormControl>
                    </FormItem>
                  )}
                />
              </section>
            </div>

            {/* Footer */}
            <DialogFooter
              className="
                !flex-row !items-center !justify-end !space-x-0
                shrink-0 gap-2 border-t border-border/60
                bg-muted/20 px-7 py-5 sm:px-8
              "
            >
              <Button
                type="button"
                variant="ghost"
                disabled={isSaving}
                onClick={handleClose}
                className="h-10 rounded-xl px-4"
              >
                Anuluj
              </Button>

              <Button
                type="submit"
                disabled={isSaving || !isDirty}
                className="h-10 gap-2 rounded-xl px-5 shadow-sm"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Zapisywanie...
                  </>
                ) : (
                  <>
                    <Save className="size-4" />
                    Zapisz zmiany
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
