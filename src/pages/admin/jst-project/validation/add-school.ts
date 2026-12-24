/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { z } from "zod";

export const addJstSchoolSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nazwa szkoły musi zawierać minimum 2 znaki.")
    .max(255, "Nazwa szkoły może zawierać maksymalnie 255 znaków."),

  address: z
    .string()
    .trim()
    .min(2, "Adres musi zawierać minimum 2 znaki.")
    .max(255, "Adres może zawierać maksymalnie 255 znaków."),

  email: z
    .string()
    .trim()
    .email("Podaj prawidłowy adres e-mail.")
    .or(z.literal("")),

  phone: z.string().trim(),

  szId: z.string().trim(),

  libId: z.string().trim(),
});

export type AddJstSchoolPayload = z.infer<typeof addJstSchoolSchema>;
