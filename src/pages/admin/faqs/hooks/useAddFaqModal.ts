import { useState } from "react";

export type FaqModalType = "ADD_FAQ" | "DELETE_FAQ" | null;

export const useFaqModal = () => {
  const [type, setType] = useState<FaqModalType>(null);

  const openAddFaq = () => setType("ADD_FAQ");
  const openDeleteFaq = () => setType("DELETE_FAQ");

  const close = () => setType(null);

  return {
    type,
    isOpen: type !== null,
    openAddFaq,
    openDeleteFaq,
    close,
  };
};
