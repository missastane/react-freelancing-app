
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleAdminCountryActivation } from "../../../services/admin/admin-country.service";

export const useToggleAdminCountryActivation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: toggleAdminCountryActivation,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["admin", "countries"],
            });

            queryClient.invalidateQueries({
                queryKey: ["admin", "countries", "options"],
            });
        },
    });
};
