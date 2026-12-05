import { z } from "zod";

export const addFaqQuestionSchema = z.object({
  question: z
    .string()
    .trim()
    .min(3, "Pytanie musi zawierać minimum 3 znaki.")
    .max(500, "Pytanie może zawierać maksymalnie 500 znaków."),

  answer: z
    .string()
    .trim()
    .min(1, "Odpowiedź jest wymagana.")
    .max(10000, "Odpowiedź może zawierać maksymalnie 10000 znaków."),
});

export type AddFaqQuestionPayload = z.infer<typeof addFaqQuestionSchema>;
