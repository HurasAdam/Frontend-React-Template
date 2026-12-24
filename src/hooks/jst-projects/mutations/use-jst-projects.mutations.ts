import { useMutation } from "@tanstack/react-query";
import type { UpdateJstProjectDescriptionPayload } from "../../../pages/admin/jst-project/validation/update-description";
import type { UpdateJstProjectNamePayload } from "../../../pages/admin/jst-project/validation/update-name";
import type { UpdateJstProjectServiceUrlPayload } from "../../../pages/admin/jst-project/validation/update-service-url";
import type { AddJstProjectPayload } from "../../../pages/admin/jst-projects/validation/add";
import { jstProjectsService } from "../../../services/jst-projects/jst-projects.service";

export const useAddJstProjectMutation = () => {
  return useMutation({
    mutationFn: (payload: AddJstProjectPayload) =>
      jstProjectsService.add(payload),
  });
};

export const useToggleJstProjectStatusMutation = () => {
  return useMutation({
    mutationFn: (projectId: string) =>
      jstProjectsService.toggleStatus(projectId),
  });
};

export const useUpdateJstProjectNameMutation = () => {
  return useMutation({
    mutationFn: ({
      projectId,
      payload,
    }: {
      projectId: string;
      payload: UpdateJstProjectNamePayload;
    }) => jstProjectsService.updateName(projectId, payload),
  });
};

export const useUpdateJstProjectDescriptionMutation = () => {
  return useMutation({
    mutationFn: ({
      projectId,
      payload,
    }: {
      projectId: string;
      payload: UpdateJstProjectDescriptionPayload;
    }) => jstProjectsService.updateDescription(projectId, payload),
  });
};

export const useUpdateJstProjectServiceUrlMutation = () => {
  return useMutation({
    mutationFn: ({
      projectId,
      payload,
    }: {
      projectId: string;
      payload: UpdateJstProjectServiceUrlPayload;
    }) => jstProjectsService.updateServiceUrl(projectId, payload),
  });
};

export const useDeleteJstProjectMutation = () => {
  return useMutation({
    mutationFn: (projectId: string) => jstProjectsService.deleteOne(projectId),
  });
};
