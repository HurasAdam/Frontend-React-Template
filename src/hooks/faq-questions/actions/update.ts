import { useQueryClient } from "@tanstack/react-query";
import type { AddFaqPayload } from "../../../pages/admin/faqs/validation/add";
import { useUpdateFaqQuestionMutation } from "../mutations/use-faq-questions.mutations";

export const useUpdateFaqQuestion = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isFaqQuestionUpdatePending } =
    useUpdateFaqQuestionMutation();

  const updateFaqQuestion = async (
    faqId: string,
    faqItemId: string,
    payload: AddFaqPayload,
  ) => {
    await mutateAsync({ faqItemId, payload });

    await queryClient.invalidateQueries({
      queryKey: ["faq-items", faqId],
    });
  };

  return {
    updateFaqQuestion,
    isFaqQuestionUpdatePending,
  };
};
