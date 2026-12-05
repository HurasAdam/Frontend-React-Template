import { useQueryClient } from "@tanstack/react-query";
import { useDeleteFaqMutation } from "../mutations/use-faqs.mutations";

export const useDeleteFaq = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isDeleteFaqPending } = useDeleteFaqMutation();

  const deleteFaq = async (faqId: StringIterator) => {
    await mutateAsync(faqId);

    await queryClient.invalidateQueries({
      queryKey: ["faqs"],
    });
  };

  return {
    deleteFaq,
    isDeleteFaqPending,
  };
};
