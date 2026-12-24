import { useQueryClient } from "@tanstack/react-query";
import { useToggleJstProjectStatusMutation } from "../mutations/use-jst-projects.mutations";

export const useToggleJstProjectStatus = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isToggleJstProjectPending } =
    useToggleJstProjectStatusMutation();

  const toggleJstProjectStatus = async (projectId: string) => {
    await mutateAsync(projectId);

    await queryClient.invalidateQueries({
      queryKey: ["jst-project", projectId],
    });
  };

  return {
    toggleJstProjectStatus,
    isToggleJstProjectPending,
  };
};
