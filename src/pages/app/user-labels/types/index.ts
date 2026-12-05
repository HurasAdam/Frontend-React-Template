/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

export type LabelColor =
  | "blue"
  | "red"
  | "violet"
  | "emerald"
  | "amber"
  | "cyan"
  | "pink"
  | "orange"
  | "indigo"
  | "lime"
  | "fuchsia"
  | "teal";
export type UserLabel = {
  id: string;
  name: string;
  color: LabelColor;
  articlesCount: number;
};

export type UserLabelPayload = {
  name: string;
  color: LabelColor;
};

export type UserLabelModalType = "add" | "edit" | "delete" | "info" | null;
