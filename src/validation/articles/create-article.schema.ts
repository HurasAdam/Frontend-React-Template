import { z } from "zod";

export const createArticleSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Tytuł musi mieć co najmniej 3 znaki.")
    .max(255, "Tytuł może mieć maksymalnie 255 znaków."),

  internalNote: z
    .string()
    .trim()
    .min(1, "Notatka wewnętrzna jest wymagana.")
    .max(9000, "Notatka wewnętrzna może mieć maksymalnie 9000 znaków."),

  product: z.string().min(1, "Wybierz produkt."),

  category: z.string().min(1, "Wybierz kategorię."),

  tags: z.array(z.string()).min(1, "Wybierz co najmniej jeden tag."),

  responseVariant: z.object({
    variantName: z
      .string()
      .min(2, "Nazwa wariantu musi mieć co najmniej 2 znaki."),

    variantContent: z
      .string()
      .min(2, "Treść wariantu musi mieć co najmniej 2 znaki."),
  }),
});

export type CreateArticlePayload = z.infer<typeof createArticleSchema>;
