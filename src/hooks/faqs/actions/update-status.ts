import { useQueryClient } from "@tanstack/react-query";
import { useUpdateFaqStatusMutation } from "../mutations/use-faqs.mutations";

export const useUpdateStatus = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isUpdateStatusPending } =
    useUpdateFaqStatusMutation();

  const updateStatus = async (faqId: string) => {
    await mutateAsync(faqId);

    await queryClient.invalidateQueries({
      queryKey: ["faq", faqId],
    });
  };

  return {
    updateStatus,
    isUpdateStatusPending,
  };
};
