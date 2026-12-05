import { useMutation } from "@tanstack/react-query";
import type { UserLabelPayload } from "../../../pages/app/user-labels/types";
import { userLabelsService } from "../../../services/user-labels/user-labels.service";

export const useAddUserLabelMutation = () => {
  return useMutation({
    mutationFn: (payload: UserLabelPayload) => userLabelsService.add(payload),
  });
};

export const useDeleteUserLabelMutation = () => {
  return useMutation({
    mutationFn: (labelId: string) => userLabelsService.deleteOne(labelId),
  });
};

export const useUpdateUserLabelMutation = () => {
  return useMutation({
    mutationFn: ({ labelId, payload }: { labelId: string; payload: unknown }) =>
      userLabelsService.updateOne(labelId, payload),
  });
};
