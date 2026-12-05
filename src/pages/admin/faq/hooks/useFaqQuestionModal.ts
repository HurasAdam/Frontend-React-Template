import { useState } from "react";

export type FaqQuestionModalType = "add" | "edit" | "delete" | null;

export const useFaqQuestionModal = () => {
  const [type, setType] = useState<FaqQuestionModalType>(null);

  const openAdd = () => setType("add");
  const openEdit = () => setType("edit");
  const openDelete = () => setType("delete");
  const close = () => setType(null);

  return {
    type,
    openAdd,
    openEdit,
    openDelete,
    close,
  };
};
