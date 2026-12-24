import { useQueryClient } from "@tanstack/react-query";
import type { UpdateJstSchoolPayload } from "../../../pages/admin/jst-project/validation/update-school";
import { useUpdateJstSchoolMutation } from "../mutations/use-jst-schools.mutations";

export const useUpdateJstSchool = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isUpdateJstSchoolPending } =
    useUpdateJstSchoolMutation();

  const updateJstSchool = async (
    projectId: string,
    schoolId: string,
    payload: UpdateJstSchoolPayload,
  ) => {
    await mutateAsync({ schoolId, payload });

    await queryClient.invalidateQueries({
      queryKey: ["jst-project", projectId],
    });
  };

  return {
    updateJstSchool,
    isUpdateJstSchoolPending,
  };
};
