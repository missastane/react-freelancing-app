import api from "../api/axios";

const profilePrefix = "/profile";

export const getActivityLogs = async (params = {}) => {
    const response = await api.get(`${profilePrefix}/activity-logs`, {
        params,
    });

    return response.data;
};