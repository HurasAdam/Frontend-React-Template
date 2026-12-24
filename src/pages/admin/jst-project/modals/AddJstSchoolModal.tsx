/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, Info, Loader2, Save } from "lucide-react";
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

import { cn } from "@/lib/utils";

import {
  addJstSchoolSchema,
  type AddJstSchoolPayload,
} from "../validation/add-school";

interface AddJstSchoolModalProps {
  open: boolean;
  isPending: boolean;
  onClose: () => void;
  onSave: (payload: AddJstSchoolPayload) => Promise<void>;
  closeOnOutsideClick?: boolean;
}

export function AddJstSchoolModal({
  open,
  isPending,
  onClose,
  onSave,
  closeOnOutsideClick = false,
}: AddJstSchoolModalProps) {
  const form = useForm<AddJstSchoolPayload>({
    resolver: zodResolver(addJstSchoolSchema),
    defaultValues: {
      name: "",
      address: "",
      email: "",
      phone: "",
      szId: "",
      libId: "",
    },
  });

  const handleClose = () => {
    if (isPending) return;

    form.reset();
    onClose();
  };

  const handleSubmit = async (payload: AddJstSchoolPayload) => {
    await onSave(payload);
  };

  const requiredMark = (
    <span className="ml-1 font-semibold text-destructive" aria-hidden="true">
      *
    </span>
  );

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!value) handleClose();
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
          "sm:max-w-[760px]",
        )}
      >
        {/* Header */}
        <div className="relative shrink-0 overflow-hidden border-b border-border/60 bg-linear-to-br from-primary/[0.09] via-primary/[0.035] to-transparent px-6 py-5 sm:px-10">
          <div className="pointer-events-none absolute -right-12 -top-20 size-52 rounded-full bg-primary/[0.07] blur-3xl" />

          <DialogHeader className="relative text-left">
            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/20">
                <Building2 className="size-[18px]" />
              </div>

              <div className="min-w-0">
                <DialogTitle className="text-[22px] font-semibold leading-tight tracking-[-0.035em] sm:text-[25px]">
                  Dodaj szkołę
                </DialogTitle>

                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  Uzupełnij wymagane dane placówki.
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
            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto scrollbar-custom overscroll-contain px-6 py-6 sm:px-10">
              {/* Required fields legend */}
              <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-muted/25 px-3.5 py-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Info className="size-4" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-foreground">
                    Wymagane informacje
                  </p>

                  <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                    Pola oznaczone gwiazdką{" "}
                    <span className="font-semibold text-destructive">*</span>{" "}
                    muszą zostać uzupełnione.
                  </p>
                </div>
              </div>

              {/* Basic information */}
              <section className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold tracking-tight">
                    Informacje podstawowe
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Podaj nazwę oraz adres szkoły.
                  </p>
                </div>

                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-xs font-medium">
                        Nazwa szkoły
                        {requiredMark}
                      </FormLabel>

                      <FormControl>
                        <Input
                          {...field}
                          autoFocus
                          disabled={isPending}
                          placeholder="np. Szkoła Podstawowa nr 1"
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
                  name="address"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-xs font-medium">
                        Adres
                        {requiredMark}
                      </FormLabel>

                      <FormControl>
                        <Input
                          {...field}
                          disabled={isPending}
                          placeholder="np. ul. Szkolna 10, 10-100 Olsztyn"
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
              </section>

              {/* Contact information */}
              <section className="space-y-4 border-t border-border/60 pt-5">
                <div>
                  <h3 className="text-sm font-semibold tracking-tight">
                    Dane kontaktowe
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Podaj adres e-mail oraz numer telefonu placówki.
                  </p>
                </div>

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-xs font-medium">
                        Adres e-mail
                        {requiredMark}
                      </FormLabel>

                      <FormControl>
                        <Input
                          {...field}
                          type="email"
                          disabled={isPending}
                          placeholder="np. sekretariat@szkola.pl"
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
                  name="phone"
                  render={({ field }) => (
                    <FormItem className="space-y-2">
                      <FormLabel className="text-xs font-medium">
                        Numer telefonu
                        {requiredMark}
                      </FormLabel>

                      <FormControl>
                        <Input
                          {...field}
                          type="tel"
                          disabled={isPending}
                          placeholder="np. 89 123 45 67"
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
              </section>

              {/* System identifiers */}
              <section className="space-y-4 border-t border-border/60 pt-5">
                <div>
                  <h3 className="text-sm font-semibold tracking-tight">
                    Identyfikatory systemowe
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Podaj identyfikatory wykorzystywane do powiązania szkoły z
                    systemami.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="szId"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className="text-xs font-medium">
                          SZ ID
                          {requiredMark}
                        </FormLabel>

                        <FormControl>
                          <Input
                            {...field}
                            disabled={isPending}
                            placeholder="ID szkoły w systemie"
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
                    name="libId"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel className="text-xs font-medium">
                          LIB ID
                          {requiredMark}
                        </FormLabel>

                        <FormControl>
                          <Input
                            {...field}
                            disabled={isPending}
                            placeholder="ID szkoły w Libnecie"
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
                </div>
              </section>

              {/* Information */}
              <div className="flex items-start gap-3 rounded-xl border border-border/60 bg-muted/25 px-3.5 py-3">
                <Info className="mt-0.5 size-4 shrink-0 text-muted-foreground" />

                <div className="min-w-0">
                  <p className="text-xs font-medium">
                    Dane szkoły zostaną przypisane do projektu
                  </p>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Po dodaniu placówka będzie widoczna na liście szkół
                    powiązanych z tym projektem JST.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <DialogFooter className="!flex-row !items-center !justify-end !space-x-0 shrink-0 gap-2 border-t border-border/60 bg-muted/20 px-6 py-4 sm:px-10">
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
                    Dodawanie...
                  </>
                ) : (
                  <>
                    <Save className="size-4" />
                    Dodaj szkołę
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
