import { useQueryClient } from "@tanstack/react-query";
import type { AddFaqPayload } from "../../../pages/admin/faqs/validation/add";
import { useAddFaqQuestionMutation } from "../mutations/use-faq-questions.mutations";

export const useAddFaqQuestion = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isAddFaqQuestionPending } =
    useAddFaqQuestionMutation();

  const addFaqQuestion = async (faqId: string, payload: AddFaqPayload) => {
    await mutateAsync({ faqId, payload });

    await queryClient.invalidateQueries({
      queryKey: ["faq", faqId],
    });

    await queryClient.invalidateQueries({
      queryKey: ["faq-items", faqId],
    });
  };

  return {
    addFaqQuestion,
    isAddFaqQuestionPending,
  };
};
