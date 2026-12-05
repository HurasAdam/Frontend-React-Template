import API from "../../config/api.config";
import type { AddFaqPayload } from "../../pages/admin/faqs/validation/add";

const BASE_URL = "/api/faqs";

const add = (payload: AddFaqPayload): Promise<void> => {
  return API.post(BASE_URL, payload);
};

const find = () => {
  return API.get(BASE_URL);
};

const findOneById = (faqId: string) => {
  return API.get(`${BASE_URL}/${faqId}`);
};

export const updateTitle = (faqId: string, payload: string) => {
  return API.patch(`${BASE_URL}/${faqId}/title`, payload);
};

export const updateDescription = (faqId: string, payload: string) => {
  return API.patch(`${BASE_URL}/${faqId}/description`, payload);
};

export const updateIcon = (faqId: string, payload: string) => {
  return API.patch(`${BASE_URL}/${faqId}/icon`, payload);
};

export const updateStatus = (faqId: string) => {
  return API.patch(`${BASE_URL}/${faqId}/toggle-status`);
};

export const deleteOne = (faqId: string) => {
  return API.delete(`${BASE_URL}/${faqId}`);
};

export const faqService = {
  add,
  find,
  findOneById,
  updateTitle,
  updateDescription,
  updateIcon,
  updateStatus,
  deleteOne,
};
