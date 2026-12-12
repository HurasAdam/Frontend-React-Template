import API from "../../config/api.config";

const BASE_URL = "/api/user-article-labels";

const setLabel = (payload: unknown) => {
  return API.put(`${BASE_URL}`, payload);
};

const findByArticleId = (articleId: string) => {
  return API.get(`${BASE_URL}/${articleId}`);
};

const removeUserArticleLabel = (userArticleLabel: string) => {
  return API.delete(`${BASE_URL}/${userArticleLabel}`);
};

export const userArticleLabelsService = {
  setLabel,
  findByArticleId,
  removeUserArticleLabel,
};
