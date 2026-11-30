import {
  Box,
  Button,
  Chip,
  Divider,
  FormControlLabel,
  Stack,
  Switch,
  Typography,
  useTheme,
} from "@mui/material";

import { useTranslation } from "react-i18next";

import NotificationSectionCard from "../shared/NotificationSectionCard";
import NotificationSettingRow from "../shared/NotificationSettingRow";

export default function DigestSection({
  digest,
  onChange,
  emailEnabled,
  disabled,
}) {
  const theme = useTheme();
  const { t } = useTranslation();

  const borderColor =
    theme.palette.surface?.borderTint ?? theme.palette.divider;

  const softBackground =
    theme.palette.surface?.soft ?? "transparent";

  return (
    <NotificationSectionCard
      title={t("settings.notifications.digest.title")}
      subtitle={t("settings.notifications.digest.subtitle")}
      right={
        <FormControlLabel
          control={
            <Switch
              checked={digest.enabled}
              disabled={disabled}
              onChange={(e) =>
                onChange({
                  digest_enabled: e.target.checked,
                })
              }
            />
          }
          label={
            digest.enabled
              ? t("common.on")
              : t("common.off")
          }
          sx={{ mr: 0 }}
        />
      }
    >
      <Stack spacing={1}>
        <NotificationSettingRow
          title={t("settings.notifications.digest.cadence.title")}
          desc={
            digest.enabled
              ? t("settings.notifications.digest.cadence.enabled", {
                  cadence: t(
                    `settings.notifications.digest.cadence.${digest.cadence}`
                  ),
                })
              : t("settings.notifications.digest.cadence.disabled")
          }
          disabled={!digest.enabled}
          action={
            <Stack direction="row" spacing={1}>
              <Button
                variant={
                  digest.cadence === "daily"
                    ? "contained"
                    : "outlined"
                }
                disabled={!digest.enabled || disabled}
                onClick={() =>
                  onChange({
                    digest_cadence: "daily",
                  })
                }
              >
                {t("settings.notifications.digest.cadence.daily")}
              </Button>

              <Button
                variant={
                  digest.cadence === "weekly"
                    ? "contained"
                    : "outlined"
                }
                disabled={!digest.enabled || disabled}
                onClick={() =>
                  onChange({
                    digest_cadence: "weekly",
                  })
                }
              >
                {t("settings.notifications.digest.cadence.weekly")}
              </Button>
            </Stack>
          }
        />

        <Divider />

        <NotificationSettingRow
          title={t("settings.notifications.digest.email.title")}
          desc={t("settings.notifications.digest.email.desc")}
          action={
            <Chip
              size="small"
              label={
                emailEnabled
                  ? t("settings.notifications.digest.email.enabled")
                  : t("settings.notifications.digest.email.disabled")
              }
              sx={{
                borderRadius: 2,
                border: `1px solid ${borderColor}`,
                backgroundColor: softBackground,
              }}
            />
          }
        />

        {!emailEnabled && (
          <Box
            sx={{
              mt: 1.25,
              p: 1.25,
              borderRadius: 2,
              border: `1px solid ${borderColor}`,
              backgroundColor: softBackground,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              {t("settings.notifications.digest.email.hint")}
            </Typography>
          </Box>
        )}
      </Stack>
    </NotificationSectionCard>
  );
}