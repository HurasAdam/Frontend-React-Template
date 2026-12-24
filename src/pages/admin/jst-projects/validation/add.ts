/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { z } from "zod";

export const jstProjectSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Nazwa projektu musi zawierać minimum 3 znaki.")
    .max(255, "Nazwa projektu może zawierać maksymalnie 255 znaków."),

  description: z
    .string()
    .trim()
    .min(3, "Opis musi zawierać minimum 3 znaki.")
    .max(255, "Opis może zawierać maksymalnie 255 znaków."),

  serviceUrl: z
    .string()
    .trim()
    .url("Podaj prawidłowy adres URL.")
    .refine(
      (value) => /^https?:\/\//i.test(value),
      "Adres musi zaczynać się od http:// lub https://.",
    ),
});

export type AddJstProjectPayload = z.infer<typeof jstProjectSchema>;
