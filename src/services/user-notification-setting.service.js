import api from "../api/axios";

const prefix = "/profile/notification-settings";

export const getNotificationSettings = async () => {
  const response = await api.get(prefix);

  return response.data;
};

export const updateNotificationSettings = async (data) => {
  const response = await api.patch(prefix, data);

  return response.data;
};