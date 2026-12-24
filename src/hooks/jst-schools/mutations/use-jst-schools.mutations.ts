import { useMutation } from "@tanstack/react-query";
import type { AddJstSchoolRequest } from "../../../pages/admin/jst-project/types";
import type { UpdateJstSchoolPayload } from "../../../pages/admin/jst-project/validation/update-school";
import { jstSchoolsService } from "../../../services/jst-schools/jst-schools.service";

export const useAddJstSchoolMutation = () => {
  return useMutation({
    mutationFn: (payload: AddJstSchoolRequest) =>
      jstSchoolsService.add(payload),
  });
};

export const useUpdateJstSchoolMutation = () => {
  return useMutation({
    mutationFn: ({
      schoolId,
      payload,
    }: {
      schoolId: string;
      payload: UpdateJstSchoolPayload;
    }) => jstSchoolsService.updateOne(schoolId, payload),
  });
};

export const useDeleteJstSchoolMutation = () => {
  return useMutation({
    mutationFn: (schoolId: string) => jstSchoolsService.deleteOne(schoolId),
  });
};
