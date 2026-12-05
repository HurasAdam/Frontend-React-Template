import type { FaqModalType } from "../hooks/useAddFaqModal";
import { AddFaqModal } from "../modals/AddFaqModal";
// import { ConfirmDialog } from "../../../../components/shared/ConfirmDialog";

interface Props {
  type: FaqModalType;
  isOpen: boolean;
  onClose: () => void;
}

export default function FaqModalsSection({ type, isOpen, onClose }: Props) {
  if (!type) return null;

  switch (type) {
    case "ADD_FAQ":
      return <AddFaqModal isOpen={isOpen} onClose={onClose} />;

    // Tutaj później dodasz DELETE_FAQ.

    default:
      return null;
  }
}
