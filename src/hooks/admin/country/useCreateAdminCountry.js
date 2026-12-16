
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createAdminCountry } from "../../../services/admin/admin-country.service";

export const useCreateAdminCountry = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createAdminCountry,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["admin", "countries"],
            });
        },
    });
};
