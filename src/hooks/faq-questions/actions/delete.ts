import { useQueryClient } from "@tanstack/react-query";
import { useDeleteFaqQuestionMutation } from "../mutations/use-faq-questions.mutations";

export const useDeleteFaqQuestion = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isFaqQuestionDeletePending } =
    useDeleteFaqQuestionMutation();

  const deleteFaqQuestion = async (faqId: string, faqItemId: string) => {
    await mutateAsync(faqItemId);

    await queryClient.invalidateQueries({
      queryKey: ["faq-items", faqId],
    });
  };

  return {
    deleteFaqQuestion,
    isFaqQuestionDeletePending,
  };
};
