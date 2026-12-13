import api from "../api/axios";

const authPrefix = "/auth/connected-accounts";

export const getConnectedAccounts = async () => {
    const response = await api.get(`${authPrefix}/`);

    return response.data;
};

export const disconnectAccount = async (provider) => {
    const response = await api.delete(
        `${authPrefix}/${provider}`
    );

    return response.data;
};

