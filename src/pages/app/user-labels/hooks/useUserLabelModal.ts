import { useState } from "react";

import type { UserLabel, UserLabelModalType } from "../types";

export const useUserLabelModal = () => {
  const [type, setType] = useState<UserLabelModalType>(null);
  const [selectedLabel, setSelectedLabel] = useState<UserLabel | null>(null);

  const openAdd = () => {
    setSelectedLabel(null);
    setType("add");
  };

  const openEdit = (label: UserLabel) => {
    setSelectedLabel(label);
    setType("edit");
  };

  const openDelete = (label: UserLabel) => {
    setSelectedLabel(label);
    setType("delete");
  };

  const openInfo = () => {
    setSelectedLabel(null);
    setType("info");
  };

  const close = () => {
    setType(null);
    setSelectedLabel(null);
  };

  return {
    type,
    selectedLabel,
    openAdd,
    openEdit,
    openDelete,
    openInfo,
    close,
  };
};
