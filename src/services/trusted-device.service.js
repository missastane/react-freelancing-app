
import api from "../api/axios";

const trustedDevicePrefix = "/auth/trusted-devices";

export const getTrustedDevices = async (page = 1, perPage = 10) => {
    const response = await api.get(trustedDevicePrefix, {
        params: {
            page,
            per_page: perPage,
        },
    });

    return response.data;
};

export const updateTrustedDevice = async ({ deviceId, data }) => {
    const response = await api.patch(
        `${trustedDevicePrefix}/update/${deviceId}`,
        data
    );

    return response.data;
};

export const revokeTrustedDevice = async (deviceId) => {
    const response = await api.delete(
        `${trustedDevicePrefix}/delete/${deviceId}`
    );

    return response.data;
};

export const revokeAllTrustedDevices = async () => {
    const response = await api.delete(
        `${trustedDevicePrefix}/delete-all`
    );

    return response.data;
};
