import API from "../../config/api.config";
import type { AddFaqQuestionPayload } from "../../pages/admin/faq/validation/add-question";

const BASE_URL = "/api/faq-items";

const add = (faqId: string, payload: AddFaqQuestionPayload): Promise<void> => {
  return API.post(BASE_URL, {
    faqId,
    answer: payload.answer,
    question: payload.question,
  });
};

const findByFaqId = (faqId: string) => {
  return API.get(`${BASE_URL}/${faqId}/items`);
};

const updateOne = (faqItemId: string, payload) => {
  return API.patch(`${BASE_URL}/${faqItemId}`, payload);
};

const deleteOne = (faqItemId: string) => {
  return API.delete(`${BASE_URL}/${faqItemId}`);
};

export const faqQuestionService = {
  add,
  findByFaqId,
  updateOne,
  deleteOne,
};
