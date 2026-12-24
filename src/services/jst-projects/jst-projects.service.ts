import API from "../../config/api.config";
import type { UpdateJstProjectDescriptionPayload } from "../../pages/admin/jst-project/validation/update-description";
import type { UpdateJstProjectNamePayload } from "../../pages/admin/jst-project/validation/update-name";
import type { UpdateJstProjectServiceUrlPayload } from "../../pages/admin/jst-project/validation/update-service-url";
import type { AddJstProjectPayload } from "../../pages/admin/jst-projects/validation/add";

const BASE_URL = "/api/jst-projects";

const add = (payload: AddJstProjectPayload): Promise<void> => {
  return API.post(BASE_URL, payload);
};

const find = () => {
  return API.get(BASE_URL);
};

const findPublic = () => {
  return API.get(`${BASE_URL}/public`);
};

const findOne = (projectId: string) => {
  return API.get(`${BASE_URL}/${projectId}`);
};

const toggleStatus = (projectId: string) => {
  return API.patch(`${BASE_URL}/${projectId}/toggle-status`);
};

const updateName = (
  projectId: string,
  payload: UpdateJstProjectNamePayload,
) => {
  return API.patch(`${BASE_URL}/${projectId}/name`, payload);
};

const updateDescription = (
  projectId: string,
  payload: UpdateJstProjectDescriptionPayload,
) => {
  return API.patch(`${BASE_URL}/${projectId}/description`, payload);
};

const updateServiceUrl = (
  projectId: string,
  payload: UpdateJstProjectServiceUrlPayload,
) => {
  return API.patch(`${BASE_URL}/${projectId}/service-url`, payload);
};

const deleteOne = (projectId: string): Promise<void> => {
  return API.delete(`${BASE_URL}/${projectId}`);
};

export const jstProjectsService = {
  add,
  find,
  findPublic,
  findOne,
  toggleStatus,
  updateName,
  updateDescription,
  updateServiceUrl,
  deleteOne,
};
