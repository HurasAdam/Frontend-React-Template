import { useQueryClient } from "@tanstack/react-query";
import { useUpdateFaqTitleMutation } from "../mutations/use-faqs.mutations";

export const useUpdateTitle = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isUpdateTitlePending } =
    useUpdateFaqTitleMutation();

  const updateTitle = async (faqId: string, payload: string) => {
    await mutateAsync({ faqId, payload });

    await queryClient.invalidateQueries({
      queryKey: ["faq", faqId],
    });
  };

  return {
    updateTitle,
    isUpdateTitlePending,
  };
};
