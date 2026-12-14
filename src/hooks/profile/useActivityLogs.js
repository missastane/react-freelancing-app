import { useQuery, keepPreviousData } from "@tanstack/react-query";

import { getActivityLogs } from "../../services/activityLog.service";

export const useActivityLogs = (params = {}) => {
    return useQuery({
        queryKey: ["profile", "activity-logs", params],
        queryFn: () => getActivityLogs(params),
        placeholderData: keepPreviousData,
        staleTime: 30 * 1000,
    });
};