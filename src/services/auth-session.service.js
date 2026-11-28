import api from "../api/axios";

const authSessionPrefix = "/auth/sessions";

export const getAuthSessions = async (page = 1, perPage = 10) => {
    const response = await api.get(authSessionPrefix, {
        params: {
            page,
            per_page: perPage,
        },
    });

    return response.data;
};

export const revokeAuthSession = async (sessionId) => {
    const response = await api.delete(
        `${authSessionPrefix}/${sessionId}`
    );

    return response.data;
};

export const revokeOtherAuthSessions = async () => {
    const response = await api.delete(
        `${authSessionPrefix}/others`
    );

    return response.data;
};