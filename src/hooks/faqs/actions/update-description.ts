import { useQueryClient } from "@tanstack/react-query";
import { useUpdateFaqDescriptionMutation } from "../mutations/use-faqs.mutations";

export const useUpdateDescription = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isUpdateDescriptionPending } =
    useUpdateFaqDescriptionMutation();

  const updateDescription = async (faqId: string, payload: string) => {
    await mutateAsync({ faqId, payload });

    await queryClient.invalidateQueries({
      queryKey: ["faq", faqId],
    });
  };

  return {
    updateDescription,
    isUpdateDescriptionPending,
  };
};
