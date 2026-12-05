/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { FileText, Palette, Tags, UserRound } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface UserLabelsInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const UserLabelsInfoModal = ({
  open,
  onOpenChange,
}: UserLabelsInfoModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[520px] rounded-2xl p-6">
        <DialogHeader className="space-y-2">
          <div className="flex size-10 items-center justify-center rounded-xl bg-muted">
            <Tags className="size-5 text-muted-foreground" />
          </div>

          <DialogTitle className="text-lg font-semibold">
            Jak działają etykiety?
          </DialogTitle>

          <DialogDescription className="text-sm leading-relaxed">
            Etykiety pomagają organizować artykuły według własnych kategorii i
            szybciej odnajdywać powiązane treści.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-5">
          <InfoItem
            icon={UserRound}
            title="Prywatne oznaczenia"
            description="Etykiety są przypisane do Twojego konta. Inni użytkownicy nie widzą Twoich oznaczeń."
          />

          <InfoItem
            icon={Palette}
            title="Własne nazwy i kolory"
            description="Możesz tworzyć etykiety, nadawać im własne nazwy i wybierać spośród dostępnych kolorów."
          />

          <InfoItem
            icon={FileText}
            title="Przypisywanie do artykułów"
            description="Do każdego artykułu możesz przypisać jedną własną etykietę. Możesz wykorzystywać tę samą etykietę w wielu artykułach."
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

interface InfoItemProps {
  icon: React.ElementType;
  title: string;
  description: string;
}

const InfoItem = ({ icon: Icon, title, description }: InfoItemProps) => (
  <div className="flex items-start gap-3">
    <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border bg-background">
      <Icon className="size-4 text-muted-foreground" />
    </div>

    <div className="min-w-0 space-y-1">
      <h3 className="text-sm font-medium">{title}</h3>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  </div>
);

export default UserLabelsInfoModal;
