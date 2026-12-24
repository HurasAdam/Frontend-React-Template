/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { useState } from "react";

export interface JstSchool {
  id: string;
  name: string;
  address: string;
  email?: string;
  phone?: string;
  szId?: string;
  libId?: string;
}

export type JstSchoolModalType = "add" | "edit" | "delete" | null;

export const useJstSchoolModal = () => {
  const [type, setType] = useState<JstSchoolModalType>(null);
  const [selectedSchool, setSelectedSchool] = useState<JstSchool | null>(null);

  const openAdd = () => {
    setSelectedSchool(null);
    setType("add");
  };

  const openEdit = (school: JstSchool) => {
    setSelectedSchool(school);
    setType("edit");
  };

  const openDelete = (school: JstSchool) => {
    setSelectedSchool(school);
    setType("delete");
  };

  const close = () => {
    setType(null);
    setSelectedSchool(null);
  };

  return {
    type,
    selectedSchool,
    isOpen: type !== null,
    openAdd,
    openEdit,
    openDelete,
    close,
  };
};
