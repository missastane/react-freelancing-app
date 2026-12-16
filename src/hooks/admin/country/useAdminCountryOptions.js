import { useQuery } from "@tanstack/react-query";
import { getAdminCountryOptions } from "../../../services/admin/admin-country.service"

export const useAdminCountryOptions = ({ enabled = true } = {}) => {
    return useQuery({
        queryKey: ["admin", "countries", "options"],
        queryFn: getAdminCountryOptions,
        enabled,
        staleTime: 5 * 60 * 1000,
    });
};