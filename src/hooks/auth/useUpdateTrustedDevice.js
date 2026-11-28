
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTrustedDevice } from "../../services/trusted-device.service";

export const useUpdateTrustedDevice = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateTrustedDevice,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["auth", "trusted-devices"],
            });
        },
    });
};
