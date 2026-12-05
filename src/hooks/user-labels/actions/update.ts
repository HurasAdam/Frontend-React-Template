import { useQueryClient } from "@tanstack/react-query";
import { useUpdateUserLabelMutation } from "../mutations/use-user-labels.mutations";

export const useUpdateUserLabel = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isUpdateUserLabelPending } =
    useUpdateUserLabelMutation();

  const updateUserLabel = async (labelId: string, payload) => {
    await mutateAsync({ labelId, payload });

    await queryClient.invalidateQueries({
      queryKey: ["my-labels"],
    });
  };

  return {
    updateUserLabel,
    isUpdateUserLabelPending,
  };
};
