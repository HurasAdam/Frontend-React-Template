import { useQueryClient } from "@tanstack/react-query";
import type { AddJstProjectPayload } from "../../../pages/admin/jst-projects/validation/add";
import { useAddJstProjectMutation } from "../mutations/use-jst-projects.mutations";

export const useAddJstProject = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isAddJstProjectPending } =
    useAddJstProjectMutation();

  const addJstProject = async (payload: AddJstProjectPayload) => {
    await mutateAsync(payload);

    await queryClient.invalidateQueries({
      queryKey: ["jst-projects"],
    });
  };

  return {
    addJstProject,
    isAddJstProjectPending,
  };
};
