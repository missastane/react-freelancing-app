import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    disconnectAccount,
    getConnectedAccounts,
} from "../../services/connected-account.service";

export const useConnectedAccounts = () => {
    return useQuery({
        queryKey: ["auth", "connected-accounts"],
        queryFn: getConnectedAccounts,
    });
};

export const useDisconnectAccount = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: disconnectAccount,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["auth", "connected-accounts"],
            });
        },
    });
};