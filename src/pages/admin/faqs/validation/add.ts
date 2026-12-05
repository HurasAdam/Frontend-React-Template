import { z } from "zod";

export const faqSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Nazwa FAQ musi zawierać minimum 3 znaki.")
    .max(255, "Nazwa FAQ może zawierać maksymalnie 255 znaków."),

  description: z
    .string()
    .trim()
    .min(3, "Opis musi zawierać minimum 3 znaki.")
    .max(255, "Opis może zawierać maksymalnie 255 znaków."),

  iconKey: z.string().trim().min(1, "Wybierz ikonę."),
});

export type AddFaqPayload = z.infer<typeof faqSchema>;
