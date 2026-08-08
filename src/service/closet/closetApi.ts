import api from "../api";

export const closetApi = {
  getClosetById: (closetId: string) => {
    return api.get(`/closet/${closetId}`);
  },
};
