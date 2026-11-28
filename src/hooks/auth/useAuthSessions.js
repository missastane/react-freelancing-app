import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    getAuthSessions,
    revokeAuthSession,
    revokeOtherAuthSessions,
} from "../../services/auth-session.service";

export const useAuthSessions = ({ page = 1, perPage = 10 } = {}) => {
    return useQuery({
        queryKey: ["auth", "sessions", { page, perPage }],
        queryFn: () => getAuthSessions(page, perPage),
        placeholderData: (previousData) => previousData,
    });
};

export const useRevokeAuthSession = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: revokeAuthSession,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["auth", "sessions"],
            });
        },
    });
};

export const useRevokeOtherAuthSessions = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: revokeOtherAuthSessions,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["auth", "sessions"],
            });
        },
    });
};