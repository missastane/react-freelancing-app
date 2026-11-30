import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getNotificationSettings,
  updateNotificationSettings,
} from "../../services/user-notification-setting.service";

export const notificationSettingsQueryKey = [
  "profile",
  "notification-settings",
];

export const useNotificationSettings = () => {
  return useQuery({
    queryKey: notificationSettingsQueryKey,
    queryFn: getNotificationSettings,
  });
};

export const useUpdateNotificationSettings = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateNotificationSettings,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: notificationSettingsQueryKey,
      });
    },
  });
};