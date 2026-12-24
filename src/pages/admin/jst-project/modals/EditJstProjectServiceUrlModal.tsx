/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { zodResolver } from "@hookform/resolvers/zod";
import { ExternalLink, Globe2, Loader2, Save } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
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
  updateJstProjectServiceUrlSchema,
  type UpdateJstProjectServiceUrlPayload,
} from "../validation/update-service-url";

type Props = {
  open: boolean;
  serviceUrl: string;
  isPending: boolean;
  onClose: () => void;
  onSave: (payload: UpdateJstProjectServiceUrlPayload) => void;
};

export const EditJstProjectServiceUrlModal = ({
  open,
  serviceUrl,
  isPending,
  onClose,
  onSave,
}: Props) => {
  const form = useForm<UpdateJstProjectServiceUrlPayload>({
    resolver: zodResolver(updateJstProjectServiceUrlSchema),
    defaultValues: {
      serviceUrl,
    },
  });

  useEffect(() => {
    if (open) {
      form.reset({ serviceUrl });
    }
  }, [open, serviceUrl, form]);

  const handleSubmit = (values: UpdateJstProjectServiceUrlPayload) => {
    onSave(values);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!value && !isPending) onClose();
      }}
    >
      <DialogContent className="overflow-hidden rounded-2xl border-border/70 p-0 shadow-2xl sm:max-w-[540px]">
        <DialogHeader className="border-b border-border/60 px-6 pb-5 pt-6">
          <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-primary/5">
              <Globe2 className="size-5 text-primary" />
            </div>

            <div className="min-w-0 space-y-1">
              <DialogTitle className="text-base font-semibold tracking-tight">
                Adres strony lub systemu
              </DialogTitle>

              <DialogDescription className="text-[13px] leading-relaxed">
                Skonfiguruj adres portalu powiązanego z wybranym projektem JST.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="px-6 py-6">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-6"
            >
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">
                  Aktualnie zapisany adres
                </p>

                <div className="flex min-w-0 items-center gap-3 rounded-xl border border-border/60 bg-muted/30 px-3.5 py-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-background shadow-sm ring-1 ring-border/60">
                    <ExternalLink className="size-4 text-muted-foreground" />
                  </div>

                  <span className="min-w-0 flex-1 break-all text-[13px] text-muted-foreground">
                    {serviceUrl}
                  </span>
                </div>
              </div>

              <FormField
                control={form.control}
                name="serviceUrl"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="text-xs font-medium">
                      Nowy adres URL
                    </FormLabel>

                    <FormControl>
                      <Input
                        {...field}
                        type="url"
                        disabled={isPending}
                        placeholder="https://portal.miasto.pl"
                        className={cn(
                          "h-11 rounded-xl border-border/70 bg-background px-3.5",
                          "text-sm shadow-sm transition-colors",
                          "placeholder:text-muted-foreground/50",
                          "focus-visible:border-primary/50 focus-visible:ring-4 focus-visible:ring-primary/10",
                        )}
                      />
                    </FormControl>

                    <FormMessage className="text-xs" />

                    <p className="text-[11px] leading-relaxed text-muted-foreground">
                      Podaj pełny adres wraz z protokołem https:// lub http://.
                    </p>
                  </FormItem>
                )}
              />

              <DialogFooter className="-mx-6 -mb-6 border-t border-border/60 bg-muted/20 px-6 py-4 sm:justify-between">
                <Button
                  type="button"
                  variant="ghost"
                  disabled={isPending}
                  onClick={onClose}
                  className="rounded-xl text-muted-foreground hover:text-foreground"
                >
                  Anuluj
                </Button>

                <Button
                  type="submit"
                  disabled={isPending}
                  className="min-w-[140px] rounded-xl shadow-sm"
                >
                  {isPending ? (
                    <Loader2 className="mr-2 size-4 animate-spin" />
                  ) : (
                    <Save className="mr-2 size-4" />
                  )}
                  Zapisz zmiany
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
};
