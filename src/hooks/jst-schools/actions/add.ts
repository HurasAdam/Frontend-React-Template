import { useQueryClient } from "@tanstack/react-query";
import type { AddJstSchoolRequest } from "../../../pages/admin/jst-project/types";
import { useAddJstSchoolMutation } from "../mutations/use-jst-schools.mutations";

export const useAddJstSchool = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending: isAddJstSchoolPending } =
    useAddJstSchoolMutation();

  const addJstSchool = async (payload: AddJstSchoolRequest) => {
    await mutateAsync(payload);

    await queryClient.invalidateQueries({
      queryKey: ["jst-project", payload.jstProjectId],
    });
  };

  return {
    addJstSchool,
    isAddJstSchoolPending,
  };
};
