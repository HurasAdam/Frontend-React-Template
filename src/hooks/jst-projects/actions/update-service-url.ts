import { useQueryClient } from "@tanstack/react-query";
import type { UpdateJstProjectServiceUrlPayload } from "../../../pages/admin/jst-project/validation/update-service-url";
import { useUpdateJstProjectServiceUrlMutation } from "../mutations/use-jst-projects.mutations";

export const useUpdateJstProjectServiceUrl = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isUpdateServiceUrlPending } =
    useUpdateJstProjectServiceUrlMutation();

  const updateJstProjectServiceUrl = async (
    projectId: string,
    payload: UpdateJstProjectServiceUrlPayload,
  ) => {
    await mutateAsync({ projectId, payload });

    await queryClient.invalidateQueries({
      queryKey: ["jst-project", projectId],
    });
  };

  return {
    updateJstProjectServiceUrl,
    isUpdateServiceUrlPending,
  };
};
