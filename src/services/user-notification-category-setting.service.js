import api from "../api/axios";

const prefix = "/profile/notification-category-settings";

export const getNotificationCategorySettings = async () => {
  const response = await api.get(prefix);

  return response.data;
};

export const updateNotificationCategorySettings = async (data) => {
  const response = await api.patch(prefix, data);

  return response.data;
};