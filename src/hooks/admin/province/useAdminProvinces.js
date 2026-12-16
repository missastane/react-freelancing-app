import { useQuery } from "@tanstack/react-query";
import { getAdminProvinces } from "../../../services/admin/admin-province.service";

export const useAdminProvinces = ({
    page,
    perPage,
    search,
    countryId,
}) => {
    return useQuery({
        queryKey: ["admin", "provinces", { page, perPage, search, countryId }],
        queryFn: () =>
            getAdminProvinces(page, perPage, search, countryId),
        placeholderData: (previousData) => previousData,
    });
};