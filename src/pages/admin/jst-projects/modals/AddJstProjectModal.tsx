/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { zodResolver } from "@hookform/resolvers/zod";
import { FolderKanban, Info, Loader2, Save } from "lucide-react";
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

import { jstProjectSchema, type AddJstProjectPayload } from "../validation/add";

interface AddJstProjectModalProps {
  isOpen: boolean;
  isPending: boolean;
  onClose: () => void;
  onSubmit: (payload: AddJstProjectPayload) => Promise<void>;
  closeOnOutsideClick?: boolean;
}

export function AddJstProjectModal({
  isOpen,
  isPending,
  onClose,
  onSubmit,
  closeOnOutsideClick = true,
}: AddJstProjectModalProps) {
  const form = useForm<AddJstProjectPayload>({
    resolver: zodResolver(jstProjectSchema),
    defaultValues: {
      name: "",
      description: "",
      serviceUrl: "",
    },
  });

  const handleClose = () => {
    if (isPending) return;

    form.reset();
    onClose();
  };

  const handleSubmit = async (payload: AddJstProjectPayload) => {
    await onSubmit(payload);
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
          if (!closeOnOutsideClick || isPending) {
            event.preventDefault();
          }
        }}
        onEscapeKeyDown={(event) => {
          if (isPending) {
            event.preventDefault();
          }
        }}
        className={cn(
          "flex max-h-[90dvh] w-[calc(100%-2rem)] flex-col gap-0 overflow-hidden",
          "rounded-[24px] border border-border/70 bg-card p-0",
          "shadow-[0_32px_80px_-32px_oklch(0.2_0.04_265/0.35)]",
          "sm:max-w-[620px]",
        )}
      >
        {/* Header */}
        <div className="relative shrink-0 overflow-hidden border-b border-border/60 bg-linear-to-br from-primary/[0.09] via-primary/[0.035] to-transparent px-6 py-5 sm:px-8">
          <div className="pointer-events-none absolute -right-12 -top-20 size-52 rounded-full bg-primary/[0.07] blur-3xl" />

          <DialogHeader className="relative text-left">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <FolderKanban className="size-[18px]" />
              </div>

              <div className="min-w-0">
                <DialogTitle className="text-[22px] font-semibold leading-tight tracking-[-0.035em] sm:text-[25px]">
                  Utwórz projekt JST
                </DialogTitle>

                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Podaj podstawowe informacje o projekcie.
                </p>
              </div>
            </div>
          </DialogHeader>
        </div>

        {/* Form */}
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex min-h-0 flex-1 flex-col overflow-hidden"
          >
            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8">
              <section className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold tracking-tight">
                    Informacje podstawowe
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Podaj nazwę jednostki samorządu terytorialnego i informacje
                    o projekcie.
                  </p>
                </div>

                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-xs font-medium">
                        Nazwa projektu
                      </FormLabel>

                      <FormControl>
                        <Input
                          {...field}
                          autoFocus
                          disabled={isPending}
                          placeholder="np. Olsztyn"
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
                  name="serviceUrl"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-xs font-medium">
                        Adres strony lub systemu
                      </FormLabel>

                      <FormControl>
                        <Input
                          {...field}
                          type="url"
                          disabled={isPending}
                          placeholder="https://portal.miasto.pl"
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
                          disabled={isPending}
                          placeholder="Dodatkowe informacje i ustalenia dotyczące projektu..."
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

              {/* Visibility information */}
              <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-muted/25 px-3.5 py-3">
                <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />

                <div className="min-w-0">
                  <p className="text-xs font-medium">
                    Projekt będzie początkowo niepubliczny.
                  </p>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Widoczność projektu i przypisane do niego szkoły będzie
                    można zmienić później w ustawieniach.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <DialogFooter className="!flex-row !items-center !justify-end !space-x-0 shrink-0 gap-2 border-t border-border/60 bg-muted/20 px-6 py-4 sm:px-8">
              <Button
                type="button"
                variant="ghost"
                disabled={isPending}
                onClick={handleClose}
                className="h-10 rounded-xl px-4"
              >
                Anuluj
              </Button>

              <Button
                type="submit"
                disabled={isPending}
                className="h-10 rounded-xl px-5 shadow-sm"
              >
                {isPending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Tworzenie...
                  </>
                ) : (
                  <>
                    <Save className="size-4" />
                    Utwórz projekt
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
