/**
 * @copyright 2026 Adam Huras
 * @license Apache-2.0
 */

import { z } from "zod";

export const updateJstSchoolSchema = z.object({
  name: z.string().trim().min(2).max(255),
  address: z.string().trim().min(2).max(255),
  email: z.string().trim().email("Podaj prawidłowy adres e-mail."),
  phone: z.string().trim(),
  szId: z.string().trim(),
  libId: z.string().trim(),
});

export type UpdateJstSchoolPayload = z.infer<typeof updateJstSchoolSchema>;
