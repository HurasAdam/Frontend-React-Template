import { z } from "zod";

export const updateJstProjectNameSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nazwa projektu musi zawierać minimum 2 znaki.")
    .max(255, "Nazwa projektu może zawierać maksymalnie 255 znaków."),
});

export type UpdateJstProjectNamePayload = z.infer<
  typeof updateJstProjectNameSchema
>;
