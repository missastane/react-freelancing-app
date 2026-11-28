
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { revokeAllTrustedDevices } from "../../services/trusted-device.service";

export const useRevokeAllTrustedDevices = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: revokeAllTrustedDevices,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["auth", "trusted-devices"],
            });
        },
    });
};
