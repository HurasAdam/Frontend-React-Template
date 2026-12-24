import { useQueryClient } from "@tanstack/react-query";
import type { UpdateJstProjectNamePayload } from "../../../pages/admin/jst-project/validation/update-name";
import { useUpdateJstProjectNameMutation } from "../mutations/use-jst-projects.mutations";

export const useUpdateJstProjectName = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isUpdateNamePending } =
    useUpdateJstProjectNameMutation();

  const updateJstProjectName = async (
    projectId: string,
    payload: UpdateJstProjectNamePayload,
  ) => {
    await mutateAsync({ projectId, payload });

    await queryClient.invalidateQueries({
      queryKey: ["jst-project", projectId],
    });
  };

  return {
    updateJstProjectName,
    isUpdateNamePending,
  };
};
