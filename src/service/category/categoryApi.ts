import api from "../api";

export const categoryApi = {
  getAllCategories: () => {
    return api.get(`/categories`);
  },
};
