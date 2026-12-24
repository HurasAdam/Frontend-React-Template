import { useQueryClient } from "@tanstack/react-query";
import type { UpdateJstProjectDescriptionPayload } from "../../../pages/admin/jst-project/validation/update-description";
import { useUpdateJstProjectDescriptionMutation } from "../mutations/use-jst-projects.mutations";

export const useUpdateJstProjectDescription = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isUpdateDescriptionPending } =
    useUpdateJstProjectDescriptionMutation();

  const updateJstProjectDescription = async (
    projectId: string,
    payload: UpdateJstProjectDescriptionPayload,
  ) => {
    await mutateAsync({ projectId, payload });

    await queryClient.invalidateQueries({
      queryKey: ["jst-project", projectId],
    });
  };

  return {
    updateJstProjectDescription,
    isUpdateDescriptionPending,
  };
};
