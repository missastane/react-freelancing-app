
import { useQuery } from "@tanstack/react-query";
import { getTrustedDevices } from "../../services/trusted-device.service";

export const useTrustedDevices = ({ page = 1, perPage = 10 } = {}) => {
    return useQuery({
        queryKey: ["auth", "trusted-devices", { page, perPage }],
        queryFn: () => getTrustedDevices(page, perPage),
        placeholderData: (previousData) => previousData,
    });
};
