
import {
  FormControl,
  MenuItem,
  Select,
  Stack,
  Switch,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";

import PrivacySectionCard from "../shared/PrivacySectionCard";
import PrivacyRow from "../shared/PrivacyRow";

const MessagingSection = ({ sharedSettings, onSharedChange }) => {
  const { t } = useTranslation();

  const nobodyCanMessage = sharedSettings.who_can_message === "nobody";

  return (
    <PrivacySectionCard
      title={t("settings.privacy.messaging.title")}
      subtitle={t("settings.privacy.messaging.subtitle")}
    >
      <Stack spacing={1}>
        <PrivacyRow
          title={t("settings.privacy.messaging.whoCanMessage")}
          desc={t("settings.privacy.messaging.whoCanMessageDesc")}
          action={
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <Select
                value={sharedSettings.who_can_message}
                onChange={(event) =>
                  onSharedChange("who_can_message", event.target.value)
                }
              >
                <MenuItem value="everyone">
                  {t("settings.privacy.messaging.everyone")}
                </MenuItem>

                <MenuItem value="nobody">
                  {t("settings.privacy.messaging.nobody")}
                </MenuItem>
              </Select>
            </FormControl>
          }
        />

        <PrivacyRow
          title={t("settings.privacy.messaging.allowAttachments")}
          desc={t("settings.privacy.messaging.allowAttachmentsDesc")}
          disabled={nobodyCanMessage}
          action={
            <Switch
              checked={Boolean(sharedSettings.allow_attachments)}
              disabled={nobodyCanMessage}
              onChange={(event) =>
                onSharedChange("allow_attachments", event.target.checked)
              }
            />
          }
        />

        {nobodyCanMessage && (
          <Typography variant="caption" color="text.secondary">
            {t("settings.privacy.messaging.nobodyNotice")}
          </Typography>
        )}
      </Stack>
    </PrivacySectionCard>
  );
};

export default MessagingSection;
