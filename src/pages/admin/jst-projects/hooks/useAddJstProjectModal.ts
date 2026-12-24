import { useState } from "react";

export type JstProjectModalType = "ADD" | null;

export const useAddJstProjectModal = () => {
  const [type, setType] = useState<JstProjectModalType>(null);

  const openAddJstProject = () => setType("ADD");

  const close = () => setType(null);

  return {
    type,
    isOpen: type !== null,
    openAddJstProject,
    close,
  };
};
