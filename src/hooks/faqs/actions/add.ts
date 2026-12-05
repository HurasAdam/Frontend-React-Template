import { useQueryClient } from "@tanstack/react-query";
import type { AddFaqPayload } from "../../../pages/admin/faqs/validation/add";
import { useAddFaqMutation } from "../mutations/use-faqs.mutations";

export const useAddFaq = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isAddFaqPending } = useAddFaqMutation();

  const addFaq = async (payload: AddFaqPayload) => {
    await mutateAsync(payload);

    await queryClient.invalidateQueries({
      queryKey: ["faqs"],
    });
  };

  return {
    addFaq,
    isAddFaqPending,
  };
};
