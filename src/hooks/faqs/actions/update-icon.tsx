import { useQueryClient } from "@tanstack/react-query";
import { useUpdateFaqIconMutation } from "../mutations/use-faqs.mutations";

export const useUpdateIcon = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isUpdateIconPending } =
    useUpdateFaqIconMutation();

  const updateIcon = async (faqId: string, payload: string) => {
    await mutateAsync({ faqId, payload });

    await queryClient.invalidateQueries({
      queryKey: ["faq", faqId],
    });
  };

  return {
    updateIcon,
    isUpdateIconPending,
  };
};
