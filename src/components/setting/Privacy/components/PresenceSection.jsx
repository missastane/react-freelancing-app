
import { Stack, Switch } from "@mui/material";
import { useTranslation } from "react-i18next";

import PrivacySectionCard from "../shared/PrivacySectionCard";
import PrivacyRow from "../shared/PrivacyRow";

const PresenceSection = ({ sharedSettings, onSharedChange }) => {
  const { t } = useTranslation();

  const onlineStatusEnabled = Boolean(sharedSettings.show_online_status);

  return (
    <PrivacySectionCard
      title={t("settings.privacy.presence.title")}
      subtitle={t("settings.privacy.presence.subtitle")}
    >
      <Stack spacing={1}>
        <PrivacyRow
          title={t("settings.privacy.presence.showOnlineStatus")}
          desc={t("settings.privacy.presence.showOnlineStatusDesc")}
          action={
            <Switch
              checked={onlineStatusEnabled}
              onChange={(event) => {
                const enabled = event.target.checked;

                onSharedChange("show_online_status", enabled);

                if (!enabled) {
                  onSharedChange("show_last_seen", false);
                }
              }}
            />
          }
        />

        <PrivacyRow
          title={t("settings.privacy.presence.showLastSeen")}
          desc={t("settings.privacy.presence.showLastSeenDesc")}
          disabled={!onlineStatusEnabled}
          action={
            <Switch
              checked={Boolean(sharedSettings.show_last_seen)}
              disabled={!onlineStatusEnabled}
              onChange={(event) =>
                onSharedChange("show_last_seen", event.target.checked)
              }
            />
          }
        />
      </Stack>
    </PrivacySectionCard>
  );
};

export default PresenceSection;
