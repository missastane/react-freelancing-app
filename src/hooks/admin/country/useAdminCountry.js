
import { useQuery } from "@tanstack/react-query";
import { getAdminCountry } from "../../../services/admin/admin-country.service";

export const useAdminCountry = (countryId, { enabled = true } = {}) => {
    return useQuery({
        queryKey: ["admin", "countries", "detail", countryId],
        queryFn: () => getAdminCountry(countryId),
        enabled: enabled && !!countryId,
    });
};
