
import api from "../api/axios";

const userSettingPrefix = "/profile/settings";

export const getUserSettings = async () => {
    const response = await api.get(userSettingPrefix);

    return response.data;
};

export const updateUserSettings = async (data) => {
    const response = await api.patch(userSettingPrefix, data);

    return response.data;
};
