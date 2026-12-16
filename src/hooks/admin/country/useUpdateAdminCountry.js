
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAdminCountry } from "../../../services/admin/admin-country.service";

export const useUpdateAdminCountry = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ countryId, data }) =>
            updateAdminCountry(countryId, data),

        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({
                queryKey: ["admin", "countries"],
            });

            queryClient.invalidateQueries({
                queryKey: ["admin", "countries", "detail", variables.countryId],
            });
        },
    });
};
