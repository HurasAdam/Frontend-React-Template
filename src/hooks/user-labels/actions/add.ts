import { useQueryClient } from "@tanstack/react-query";
import type { UserLabelPayload } from "../../../pages/app/user-labels/types";
import { useAddUserLabelMutation } from "../mutations/use-user-labels.mutations";

export const useAddUserLabel = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isAddUserLabelPending } =
    useAddUserLabelMutation();

  const addUserLabel = async (payload: UserLabelPayload) => {
    await mutateAsync(payload);

    await queryClient.invalidateQueries({
      queryKey: ["my-labels"],
    });
  };

  return {
    addUserLabel,
    isAddUserLabelPending,
  };
};
