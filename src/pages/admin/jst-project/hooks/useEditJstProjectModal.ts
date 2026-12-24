/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { useState } from "react";

export type EditJstProjectModalType =
  | "name"
  | "description"
  | "serviceUrl"
  | "visibility"
  | "delete"
  | null;

export const useEditJstProjectModal = () => {
  const [type, setType] = useState<EditJstProjectModalType>(null);

  const openName = () => setType("name");
  const openDescription = () => setType("description");
  const openServiceUrl = () => setType("serviceUrl");
  const openDelete = () => setType("delete");
  const openVisibilityChange = () => setType("visibility");
  const close = () => setType(null);

  return {
    type,
    isOpen: type !== null,
    openName,
    openDescription,
    openServiceUrl,
    openVisibilityChange,
    openDelete,
    close,
  };
};
