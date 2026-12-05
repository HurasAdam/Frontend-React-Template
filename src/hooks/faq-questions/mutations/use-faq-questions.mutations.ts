import { useMutation } from "@tanstack/react-query";
import type { AddFaqQuestionPayload } from "../../../pages/admin/faq/validation/add-question";
import { faqQuestionService } from "../../../services/faq-questions/faq-question.service";

export const useAddFaqQuestionMutation = () => {
  return useMutation({
    mutationFn: ({
      faqId,
      payload,
    }: {
      faqId: string;
      payload: AddFaqQuestionPayload;
    }) => faqQuestionService.add(faqId, payload),
  });
};
export const useUpdateFaqQuestionMutation = () => {
  return useMutation({
    mutationFn: ({
      faqItemId,
      payload,
    }: {
      faqItemId: string;
      payload: AddFaqQuestionPayload;
    }) => faqQuestionService.updateOne(faqItemId, payload),
  });
};

export const useDeleteFaqQuestionMutation = () => {
  return useMutation({
    mutationFn: (faqItemId: string) => faqQuestionService.deleteOne(faqItemId),
  });
};
