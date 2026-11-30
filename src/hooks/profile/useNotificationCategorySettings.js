import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getNotificationCategorySettings,
  updateNotificationCategorySettings,
} from "../../services/user-notification-category-setting.service";

export const notificationCategorySettingsQueryKey = [
  "profile",
  "notification-category-settings",
];

export const useNotificationCategorySettings = () => {
  return useQuery({
    queryKey: notificationCategorySettingsQueryKey,
    queryFn: getNotificationCategorySettings,
  });
};

export const useUpdateNotificationCategorySettings = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateNotificationCategorySettings,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: notificationCategorySettingsQueryKey,
      });
    },
  });
};