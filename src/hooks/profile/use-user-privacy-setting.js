
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getPrivacySettings,
  updatePrivacySettings,
} from "../../services/user-privacy-setting.service";

export const privacySettingsQueryKey = [
  "profile",
  "privacy-settings",
];

export const usePrivacySettings = (role) => {
  return useQuery({
    queryKey: [...privacySettingsQueryKey, role],
    queryFn: getPrivacySettings,
    enabled: Boolean(role),
  });
};

export const useUpdatePrivacySettings = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updatePrivacySettings,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: privacySettingsQueryKey,
      });
    },
  });
};
