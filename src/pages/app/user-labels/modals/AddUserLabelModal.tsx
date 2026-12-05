/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { Check, Tag } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getUserLabelColor,
  userLabelColors,
} from "../../../../constants/user-label-colors";
import type { LabelColor, UserLabel, UserLabelPayload } from "../types";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: UserLabelPayload) => void;
  labels: UserLabel[];
  editingLabel?: UserLabel | null;
  isPending: boolean;
}

export const AddUserLabelModal = ({
  isOpen,
  onClose,
  onSubmit,
  labels,
  editingLabel,
  isPending,
}: Props) => {
  const [name, setName] = useState("");
  const [color, setColor] = useState<LabelColor>("blue");

  useEffect(() => {
    if (!isOpen) return;

    setName(editingLabel?.name ?? "");
    setColor(editingLabel?.color ?? "blue");
  }, [isOpen, editingLabel]);

  const duplicateName = labels.some(
    (label) =>
      label.name.toLowerCase() === name.trim().toLowerCase() &&
      label.id !== editingLabel?.id,
  );

  const isValid = name.trim().length > 0 && !duplicateName;

  const handleSubmit = () => {
    if (!isValid || isPending) return;

    onSubmit({
      name: name.trim(),
      color,
    });
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open && !isPending) onClose();
      }}
    >
      <DialogContent
        className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-[480px]"
        onInteractOutside={(event) => {
          if (isPending) event.preventDefault();
        }}
        onEscapeKeyDown={(event) => {
          if (isPending) event.preventDefault();
        }}
      >
        <DialogHeader className="border-b px-6 py-5 text-left">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-primary/10 p-2 text-primary">
              <Tag className="size-5" />
            </div>

            <div className="space-y-1">
              <DialogTitle className="text-base font-semibold">
                {editingLabel ? "Edytuj etykietę" : "Nowa etykieta"}
              </DialogTitle>

              <DialogDescription className="text-sm">
                {editingLabel
                  ? "Zmień nazwę lub kolor swojej etykiety."
                  : "Utwórz etykietę, której użyjesz do oznaczania artykułów."}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 px-6 py-6">
          <div className="space-y-2">
            <Label htmlFor="label-name">Nazwa etykiety</Label>

            <Input
              id="label-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Np. Do przeczytania"
              maxLength={40}
              autoFocus
              disabled={isPending}
              className="h-10 rounded-lg"
              onKeyDown={(event) => {
                if (event.key === "Enter" && isValid) {
                  handleSubmit();
                }
              }}
            />

            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Nazwa musi być unikalna.
              </p>

              <span className="text-xs tabular-nums text-muted-foreground">
                {name.length}/40
              </span>
            </div>

            {duplicateName && (
              <p className="text-xs text-destructive">
                Etykieta o takiej nazwie już istnieje.
              </p>
            )}
          </div>

          <div className="space-y-3">
            <Label>Kolor etykiety</Label>

            <div className="grid grid-cols-4 gap-2">
              {userLabelColors.map((option) => {
                const isSelected = color === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    disabled={isPending}
                    onClick={() => setColor(option.id)}
                    className={`
                      flex items-center gap-2 rounded-lg border px-2.5 py-2
                      text-xs font-medium transition-colors
                      disabled:pointer-events-none disabled:opacity-50
                      ${
                        isSelected
                          ? "border-primary/50 bg-muted"
                          : "border-border hover:bg-muted/50"
                      }
                    `}
                  >
                    <span
                      className={`size-3 shrink-0 rounded-full ${option.previewClassName}`}
                    />

                    <span className="truncate">{option.label}</span>

                    {isSelected && (
                      <Check className="ml-auto size-3.5 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Podgląd</Label>

            <div className="flex min-h-14 items-center rounded-lg border bg-muted/20 px-4">
              <span
                className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium ${getUserLabelColor(color).className}`}
              >
                {name.trim() || "Nazwa etykiety"}
              </span>
            </div>
          </div>
        </div>

        <DialogFooter className="border-t bg-muted/20 px-6 py-4">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isPending}
            className="rounded-lg"
          >
            Anuluj
          </Button>

          <Button
            onClick={handleSubmit}
            disabled={!isValid || isPending}
            className="rounded-lg"
          >
            {isPending
              ? "Zapisywanie..."
              : editingLabel
                ? "Zapisz zmiany"
                : "Utwórz etykietę"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
