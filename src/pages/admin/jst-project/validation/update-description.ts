import { z } from "zod";

export const updateJstProjectDescriptionSchema = z.object({
  description: z
    .string()
    .trim()
    .min(3, "Opis musi zawierać minimum 3 znaki.")
    .max(400, "Opis może zawierać maksymalnie 400 znaków."),
});

export type UpdateJstProjectDescriptionPayload = z.infer<
  typeof updateJstProjectDescriptionSchema
>;
