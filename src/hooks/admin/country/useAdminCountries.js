import { useQuery } from "@tanstack/react-query";
import { getAdminCountries } from "../../../services/admin/admin-country.service";

export const useAdminCountries = ({ page, perPage, search }) => {
    return useQuery({
        queryKey: ["admin", "countries", { page, perPage, search }],
        queryFn: () => getAdminCountries(page, perPage, search),
        placeholderData: (previousData) => previousData,
    });
};