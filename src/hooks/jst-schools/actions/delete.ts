import { useQueryClient } from "@tanstack/react-query";
import { useDeleteJstSchoolMutation } from "../mutations/use-jst-schools.mutations";

export const useDeleteJstSchool = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isDeleteJstSchoolPending } =
    useDeleteJstSchoolMutation();

  const deleteJstSchool = async (projectId: string, schoolId: string) => {
    await mutateAsync(schoolId);

    await queryClient.invalidateQueries({
      queryKey: ["jst-project", projectId],
    });
  };

  return {
    deleteJstSchool,
    isDeleteJstSchoolPending,
  };
};
