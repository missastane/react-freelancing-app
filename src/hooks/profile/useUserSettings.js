
import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getUserSettings,
    updateUserSettings,
} from "../../services/user-setting.service";

export const useUserSettings = () => {
    return useQuery({
        queryKey: ["profile", "settings"],
        queryFn: getUserSettings,
    });
};

export const useUpdateUserSettings = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateUserSettings,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["profile", "settings"],
            });
        },
    });
};
