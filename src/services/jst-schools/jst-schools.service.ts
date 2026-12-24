import API from "../../config/api.config";
import type { AddJstSchoolRequest } from "../../pages/admin/jst-project/types";
import type { UpdateJstSchoolPayload } from "../../pages/admin/jst-project/validation/update-school";

const BASE_URL = "/api/jst-schools";

const add = (payload: AddJstSchoolRequest): Promise<void> => {
  return API.post(BASE_URL, payload);
};

const updateOne = (schoolId: string, payload: UpdateJstSchoolPayload) => {
  return API.patch(`${BASE_URL}/${schoolId}`, payload);
};

const deleteOne = (schoolId: string) => {
  return API.delete(`${BASE_URL}/${schoolId}`);
};

export const jstSchoolsService = {
  add,
  updateOne,
  deleteOne,
};
