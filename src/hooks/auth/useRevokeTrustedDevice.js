
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { revokeTrustedDevice } from "../../services/trusted-device.service";

export const useRevokeTrustedDevice = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: revokeTrustedDevice,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["auth", "trusted-devices"],
            });
        },
    });
};
