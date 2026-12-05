/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, CircleHelp, Info, Loader2, Save } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { cn } from "@/lib/utils";
import type { AxiosError } from "axios";
import { toast } from "sonner";
import { faqIconOptions } from "../../../../constants/faq-icos";
import { useAddFaq } from "../../../../hooks/faqs/actions/add";
import { faqSchema, type AddFaqPayload } from "../validation/add";

interface AddFaqModalProps {
  isOpen: boolean;
  onClose: () => void;
  closeOnOutsideClick?: boolean;
}

export function AddFaqModal({
  isOpen,
  onClose,
  closeOnOutsideClick = true,
}: AddFaqModalProps) {
  const { addFaq, isAddFaqPending } = useAddFaq();

  const form = useForm<AddFaqPayload>({
    resolver: zodResolver(faqSchema),
    defaultValues: {
      title: "",
      description: "",
      iconKey: "CircleHelp",
    },
  });

  const handleClose = () => {
    if (isAddFaqPending) return;

    form.reset();
    onClose();
  };

  const handleSubmit = async (payload: AddFaqPayload) => {
    try {
      await addFaq(payload);
      onClose();
      toast.success("Dodano nową sekcję FAQ");
      return;
    } catch (error) {
      const { status } = error as AxiosError;

      if (status === 409) {
        toast.error("Sekcja FAQ o tej nazwie już istnieje", {
          description:
            "Wybierz inną nazwę. Każda sekcja FAQ musi mieć unikalny tytuł.",
        });
        return;
      }

      toast.error("Nie udało się zaktualizować wariantu szablonu.");
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) handleClose();
      }}
    >
      <DialogContent
        onInteractOutside={(event) => {
          if (!closeOnOutsideClick || isAddFaqPending) {
            event.preventDefault();
          }
        }}
        onEscapeKeyDown={(event) => {
          if (isAddFaqPending) {
            event.preventDefault();
          }
        }}
        className={cn(
          "flex max-h-[90dvh] w-[calc(100%-2rem)] flex-col gap-0 overflow-hidden",
          "rounded-[24px] border border-border/70 bg-card p-0",
          "shadow-[0_32px_80px_-32px_oklch(0.2_0.04_265/0.35)]",
          "sm:max-w-[720px]",
        )}
      >
        {/* Header */}
        <div className="relative shrink-0 overflow-hidden border-b border-border/60 bg-linear-to-br from-violet-500/[0.09] via-primary/[0.035] to-transparent px-6 py-5 sm:px-8">
          <div className="pointer-events-none absolute -right-12 -top-20 size-52 rounded-full bg-violet-500/[0.07] blur-3xl" />

          <DialogHeader className="relative text-left">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm shadow-violet-600/20">
                <CircleHelp className="size-[18px]" />
              </div>

              <div className="min-w-0">
                <DialogTitle className="text-[22px] font-semibold leading-tight tracking-[-0.035em] sm:text-[25px]">
                  Utwórz sekcję FAQ
                </DialogTitle>

                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Skonfiguruj podstawowe informacje nowej sekcji.
                </p>
              </div>
            </div>
          </DialogHeader>
        </div>

        {/* Form content */}
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex min-h-0 flex-1 flex-col overflow-hidden"
          >
            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8">
              {/* Basic information */}
              <section className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold tracking-tight">
                    Informacje podstawowe
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Nazwa i krótki opis pozwolą użytkownikom rozpoznać
                    przeznaczenie sekcji.
                  </p>
                </div>

                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-xs font-medium">
                        Nazwa sekcji
                      </FormLabel>

                      <FormControl>
                        <Input
                          {...field}
                          autoFocus
                          disabled={isAddFaqPending}
                          placeholder="np. Najczęściej zadawane pytania"
                          className={cn(
                            "h-10 rounded-xl border-border/70 bg-background",
                            "text-sm placeholder:text-muted-foreground/60",
                            "focus-visible:border-primary/50 focus-visible:ring-4 focus-visible:ring-primary/10",
                          )}
                        />
                      </FormControl>

                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-xs font-medium">
                        Opis
                      </FormLabel>

                      <FormControl>
                        <Textarea
                          {...field}
                          disabled={isAddFaqPending}
                          placeholder="Krótko opisz, jakie informacje będą dostępne w tej sekcji..."
                          rows={3}
                          className={cn(
                            "min-h-[85px] resize-none rounded-xl border-border/70 bg-background",
                            "text-sm leading-6 placeholder:text-muted-foreground/60",
                            "focus-visible:border-primary/50 focus-visible:ring-4 focus-visible:ring-primary/10",
                          )}
                        />
                      </FormControl>

                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
              </section>

              {/* Icon selection */}
              <section className="space-y-4 border-t border-border/60 pt-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-semibold tracking-tight">
                      Ikona sekcji
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      Wybierz ikonę, która najlepiej pasuje do zawartości FAQ.
                    </p>
                  </div>

                  <FormField
                    control={form.control}
                    name="iconKey"
                    render={({ field }) => {
                      const SelectedIcon =
                        faqIconOptions.find(({ name }) => name === field.value)
                          ?.icon ?? CircleHelp;

                      return (
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/[0.07] text-primary">
                          <SelectedIcon className="size-5" />
                        </div>
                      );
                    }}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="iconKey"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormControl>
                        <div className="rounded-xl border border-border/70 bg-muted/15 p-4">
                          <div className="grid grid-cols-6 gap-2 sm:grid-cols-8 md:grid-cols-10">
                            {faqIconOptions.map(({ name, icon: Icon }) => {
                              const isSelected = field.value === name;

                              return (
                                <button
                                  key={name}
                                  type="button"
                                  disabled={isAddFaqPending}
                                  title={name}
                                  aria-label={name}
                                  aria-pressed={isSelected}
                                  onClick={() => field.onChange(name)}
                                  className={cn(
                                    "group relative flex aspect-square items-center justify-center rounded-xl border",
                                    "transition-all duration-150",
                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2",
                                    isSelected
                                      ? "border-primary/50 bg-primary/[0.09] text-primary"
                                      : "border-transparent bg-background/70 text-muted-foreground hover:border-border hover:bg-background hover:text-foreground",
                                    "disabled:pointer-events-none disabled:opacity-50",
                                  )}
                                >
                                  <Icon className="size-[18px] transition-transform duration-150 " />

                                  {isSelected && (
                                    <span className="absolute -right-1 -top-1 flex size-[17px] items-center justify-center rounded-full border-2 border-card bg-primary text-primary-foreground">
                                      <Check className="size-2.5" />
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </FormControl>

                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
              </section>

              {/* Visibility information */}
              <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-muted/25 px-3.5 py-3">
                <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />

                <div className="min-w-0">
                  <p className="text-xs font-medium">
                    Sekcja zostanie utworzona jako niepubliczna
                  </p>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Po utworzeniu będziesz mógł dodać pytania i odpowiedzi, a
                    następnie opublikować całą sekcję.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <DialogFooter className="!flex-row !items-center !justify-end !space-x-0 shrink-0 gap-2 border-t border-border/60 bg-muted/20 px-6 py-4 sm:px-8">
              <Button
                type="button"
                variant="ghost"
                disabled={isAddFaqPending}
                onClick={handleClose}
                className="h-10 rounded-xl px-4"
              >
                Anuluj
              </Button>

              <Button
                type="submit"
                disabled={isAddFaqPending}
                className="h-10 rounded-xl px-5 shadow-sm"
              >
                {isAddFaqPending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Tworzenie...
                  </>
                ) : (
                  <>
                    <Save className="size-4" />
                    Utwórz sekcję
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
