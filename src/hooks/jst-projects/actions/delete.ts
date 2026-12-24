import { useQueryClient } from "@tanstack/react-query";
import { useDeleteJstProjectMutation } from "../mutations/use-jst-projects.mutations";

export const useDeleteJstProject = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isDeletePending } =
    useDeleteJstProjectMutation();

  const deleteJstProject = async (projectId: string) => {
    await mutateAsync(projectId);

    await queryClient.invalidateQueries({
      queryKey: ["jst-project", projectId],
    });
  };

  return {
    deleteJstProject,
    isDeletePending,
  };
};
