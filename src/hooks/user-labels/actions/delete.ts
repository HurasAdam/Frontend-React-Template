import { useQueryClient } from "@tanstack/react-query";
import { useDeleteUserLabelMutation } from "../mutations/use-user-labels.mutations";

export const useDeleteUserLabel = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isDeleteUserLabelPending } =
    useDeleteUserLabelMutation();

  const deleteUserLabel = async (labelId: string) => {
    await mutateAsync(labelId);

    await queryClient.invalidateQueries({
      queryKey: ["my-labels"],
    });
  };

  return {
    deleteUserLabel,
    isDeleteUserLabelPending,
  };
};
