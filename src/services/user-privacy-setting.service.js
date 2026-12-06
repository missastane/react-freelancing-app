
import api from "../api/axios";

const prefix = "/profile/privacy-settings";

export const getPrivacySettings = async () => {
  const response = await api.get(prefix);

  return response.data;
};

export const updatePrivacySettings = async (data) => {
  const response = await api.patch(prefix, data);

  return response.data;
};
