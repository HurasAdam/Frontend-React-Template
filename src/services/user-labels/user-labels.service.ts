import API from "../../config/api.config";
import type { UserLabelPayload } from "../../pages/app/user-labels/types";

const BASE_URL = "/api/user-labels";

const add = (payload: UserLabelPayload) => {
  return API.post(`${BASE_URL}`, payload);
};

const findMyLabels = () => {
  return API.get(`${BASE_URL}`);
};

const updateOne = (labelId: string, payload: unknown) => {
  return API.patch(`${BASE_URL}/${labelId}`, payload);
};

const deleteOne = (labelId: string) => {
  return API.delete(`${BASE_URL}/${labelId}`);
};

export const userLabelsService = {
  add,
  findMyLabels,
  updateOne,
  deleteOne,
};
