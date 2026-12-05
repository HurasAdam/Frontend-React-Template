/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { useState } from "react";

export type EditFaqModalType =
  | "title"
  | "description"
  | "icon"
  | "status"
  | "delete"
  | null;

export const useEditFaqModal = () => {
  const [type, setType] = useState<EditFaqModalType>(null);

  const openTitle = () => setType("title");
  const openDescription = () => setType("description");
  const openIcon = () => setType("icon");
  const openStatus = () => setType("status");
  const openDelete = () => setType("delete");

  const close = () => setType(null);

  return {
    type,
    isOpen: type !== null,
    openTitle,
    openDescription,
    openIcon,
    openStatus,
    openDelete,
    close,
  };
};
