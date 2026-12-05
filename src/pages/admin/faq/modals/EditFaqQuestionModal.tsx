/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { zodResolver } from "@hookform/resolvers/zod";
import { FileQuestion, Loader2, Save } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const editFaqQuestionSchema = z.object({
  question: z.string().trim().min(1, "Wpisz treść pytania.").max(500),
  answer: z.string().trim().min(1, "Wpisz treść odpowiedzi.").max(10000),
});

type FormValues = z.infer<typeof editFaqQuestionSchema>;

type Props = {
  open: boolean;
  isPending: boolean;
  question: string;
  answer: string;
  onClose: () => void;
  onSave: (payload: FormValues) => Promise<unknown>;
};

export const EditFaqQuestionModal = ({
  open,
  isPending,
  question,
  answer,
  onClose,
  onSave,
}: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(editFaqQuestionSchema),
    defaultValues: {
      question: "",
      answer: "",
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        question,
        answer,
      });
    }
  }, [open, question, answer, reset]);

  const handleClose = () => {
    if (isPending) return;
    onClose();
  };

  const handleSave = async (values: FormValues) => {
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
          gap-0 overflow-hidden
          rounded-[24px] border border-border/70 bg-card p-0
          shadow-[0_32px_80px_-32px_oklch(0.2_0.04_265/0.35)]
          sm:max-w-[780px]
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
                <FileQuestion className="size-[19px]" />
              </div>

              <div className="min-w-0 flex-1">
                <DialogTitle
                  className="
                    text-[23px] font-semibold leading-tight
                    tracking-[-0.025em]
                  "
                >
                  Edytuj pytanie
                </DialogTitle>

                <DialogDescription
                  className="
                    mt-1.5 text-[13px] leading-5
                    text-muted-foreground
                  "
                >
                  Zaktualizuj treść pytania lub przypisaną do niego odpowiedź.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
        </div>

        {/* Form */}

        <form onSubmit={handleSubmit(handleSave)}>
          <div className="space-y-6 px-8 py-7">
            {/* Question */}

            <div className="space-y-2">
              <label
                htmlFor="edit-faq-question"
                className="text-[13px] font-medium text-foreground"
              >
                Treść pytania
              </label>

              <Input
                id="edit-faq-question"
                placeholder="Np. Jak zmienić hasło ucznia?"
                maxLength={500}
                disabled={isPending}
                className="mt-2"
                aria-invalid={!!errors.question}
                {...register("question")}
              />

              {errors.question && (
                <p className="text-xs text-destructive">
                  {errors.question.message}
                </p>
              )}
            </div>

            {/* Answer */}

            <div className="space-y-2">
              <label
                htmlFor="edit-faq-answer"
                className="text-[13px] font-medium text-foreground"
              >
                Odpowiedź
              </label>

              <Textarea
                id="edit-faq-answer"
                placeholder="Opisz rozwiązanie problemu krok po kroku..."
                rows={12}
                maxLength={10000}
                disabled={isPending}
                aria-invalid={!!errors.answer}
                className="mt-2 min-h-[240px] resize-y leading-relaxed"
                {...register("answer")}
              />

              {errors.answer && (
                <p className="text-xs text-destructive">
                  {errors.answer.message}
                </p>
              )}
            </div>

            {/* Information */}

            <div
              className="
                rounded-xl bg-muted/50 px-4 py-3
                text-xs leading-5 text-muted-foreground
              "
            >
              Zapisanie zmian zaktualizuje pytanie i przypisaną do niego
              odpowiedź w tej sekcji FAQ.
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
              type="submit"
              size="lg"
              className="min-w-[155px] gap-2 rounded-xl px-6"
              disabled={isPending}
            >
              {isPending ? (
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
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
