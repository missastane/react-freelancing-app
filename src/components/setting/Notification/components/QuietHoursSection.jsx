
import {
  Button,
  Chip,
  Divider,
  FormControlLabel,
  Stack,
  Switch,
} from "@mui/material";
import { useTranslation } from "react-i18next";

import NotificationSectionCard from "../shared/NotificationSectionCard";
import NotificationSettingRow from "../shared/NotificationSettingRow";

export default function QuietHoursSection({
  quiet,
  onChange,
  onConfigure,
  disabled,
}) {
  const { t } = useTranslation();

  return (
    <NotificationSectionCard
      title={t("settings.notifications.quietHours.title")}
      subtitle={t("settings.notifications.quietHours.subtitle")}
      right={
        <FormControlLabel
          control={
            <Switch
              checked={quiet.enabled}
              disabled={disabled}
              onChange={(e) =>
                onChange({
                  quiet_hours_enabled: e.target.checked,
                })
              }
            />
          }
          label={
            quiet.enabled
              ? t("common.on")
              : t("common.off")
          }
          sx={{ mr: 0 }}
        />
      }
    >
      <Stack spacing={1}>
        <NotificationSettingRow
          title={t("settings.notifications.quietHours.schedule.title")}
          desc={
            quiet.enabled
              ? t("settings.notifications.quietHours.schedule.enabled", {
                start: quiet.start,
                end: quiet.end,
              })
              : t("settings.notifications.quietHours.schedule.disabled")
          }
          disabled={!quiet.enabled}
          action={
            <Button
              variant="outlined"
              disabled={!quiet.enabled || disabled}
              onClick={onConfigure}
            >
              {t("settings.notifications.quietHours.schedule.configure")}
            </Button>
          }
        />

        <Divider />

        <NotificationSettingRow
          title={t("settings.notifications.quietHours.security.title")}
          desc={t("settings.notifications.quietHours.security.desc")}
          action={
            <Chip
              size="small"
              label={t("settings.notifications.categories.alwaysOn")}
            />
          }
        />
      </Stack>
    </NotificationSectionCard>
  );
}
