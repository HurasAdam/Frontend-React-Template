/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { z } from "zod";

export const updateJstProjectServiceUrlSchema = z.object({
  serviceUrl: z
    .string()
    .trim()
    .min(1, "Adres strony lub systemu jest wymagany.")
    .url("Podaj prawidłowy adres URL.")
    .refine(
      (value) => /^https?:\/\//i.test(value),
      "Adres musi zaczynać się od http:// lub https://.",
    ),
});

export type UpdateJstProjectServiceUrlPayload = z.infer<
  typeof updateJstProjectServiceUrlSchema
>;
