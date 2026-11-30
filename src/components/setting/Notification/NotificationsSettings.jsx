
import * as React from "react";
import {
  Box,
  Button,
  Chip,
  Stack,
  Switch,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

import SettingsSectionHeader from "../shared/SettingsSectionHeader";
import { useTranslation } from "react-i18next";
import DeliveryChannelsSection from "./components/DeliveryChannelsSection";
import NotificationCategoriesSection from "./components/NotificationCategoriesSection";
import QuietHoursSection from "./components/QuietHoursSection";
import DigestSection from "./components/DigestSection";
import QuietHoursDialog from "./components/QuietHoursDialog";
import { useNotification } from "../../../hooks/useNotification";
import {
  useNotificationSettings,
  useUpdateNotificationSettings,
} from "../../../hooks/profile/useNotificationSettings";

import {
  useNotificationCategorySettings,
  useUpdateNotificationCategorySettings,
} from "../../../hooks/profile/useNotificationCategorySettings";

function Toggle({ checked, onChange, disabled }) {
  return (
    <Switch
      checked={checked}
      onChange={onChange}
      disabled={disabled}
    />
  );
}

export default function NotificationsSettings() {
  const theme = useTheme();
  const isSmUp = useMediaQuery(theme.breakpoints.up("sm"));
  const { t } = useTranslation();
  const [quietHoursDialogOpen, setQuietHoursDialogOpen] =
    React.useState(false);

  const { showNotification } = useNotification();

  const {
    data: settingsResponse,
    isLoading: settingsLoading,
    isError: settingsError,
  } = useNotificationSettings();

  const {
    data: categoriesResponse,
    isLoading: categoriesLoading,
    isError: categoriesError,
  } = useNotificationCategorySettings();

  const updateSettings = useUpdateNotificationSettings();
  const updateCategories = useUpdateNotificationCategorySettings();

  const settings = settingsResponse?.data;
  const categorySettings = categoriesResponse?.data;

  const channels = settings?.channels;
  const quietHours = settings?.quiet_hours;
  const digest = settings?.digest;
  const categories = categorySettings?.categories ?? [];

  const isLoading = settingsLoading || categoriesLoading;
  const hasError = settingsError || categoriesError;

  const handleUpdateSettings = (data) => {
    updateSettings.mutate(data);
  };

  const handleSaveQuietHours = async (data) => {
    try {
      const response = await updateSettings.mutateAsync(data);

      showNotification(response.message, "success");
      setQuietHoursDialogOpen(false);
    } catch (error) {
      showNotification(
        error?.response?.data?.message ||
        "Failed to update quiet hours.",
        "error"
      );
    }
  };

  const handleCategoryToggle = (category, enabled) => {
    updateCategories.mutate({
      categories: [
        {
          category,
          enabled,
        },
      ],
    });
  };

  const handleToggleAll = (enabled) => {
    updateCategories.mutate({
      categories: categories
        .filter((category) => !category.locked)
        .map((category) => ({
          category: category.category,
          enabled,
        })),
    });
  };

  const totalOn = categories.filter(
    (category) => category.enabled
  ).length;

  if (isLoading) {
    return null;
  }

  if (hasError || !settings || !categorySettings) {
    return (
      <Box>
        <SettingsSectionHeader
          title={t("settings.notifications.title")}
          subtitle={t("settings.notifications.subtitle")}
        />
        <Box sx={{ color: "error.main" }}>
          {t("settings.notifications.loadError")}
        </Box>
      </Box>
    );
  }

  return (
    <Box>

      <SettingsSectionHeader
        title={t("settings.notifications.title")}
        subtitle={t("settings.notifications.subtitle")}
        right={
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            sx={{
              width: { xs: "100%", sm: "auto" },
              minWidth: 0,
              flexWrap: { sm: "wrap" },
              alignItems: { xs: "stretch", sm: "center" },
            }}
          >
            <Chip
              size="small"
              label={t("settings.notifications.enabledCount", {
                count: totalOn,
              })}
              sx={{
                alignSelf: { xs: "flex-start", sm: "center" },
                borderRadius: 2,
                border: `1px solid ${theme.palette.surface?.borderTint ??
                  theme.palette.divider
                  }`,
                backgroundColor:
                  theme.palette.surface?.soft ?? "transparent",
              }}
            />

            <Button
              fullWidth={!isSmUp}
              variant="outlined"
              disabled={updateCategories.isPending}
              onClick={() => handleToggleAll(true)}
            >
              {t("settings.notifications.enableAll")}
            </Button>

            <Button
              fullWidth={!isSmUp}
              variant="outlined"
              disabled={updateCategories.isPending}
              onClick={() => handleToggleAll(false)}
            >
              {t("settings.notifications.disableAll")}
            </Button>
          </Stack>
        }
      />

      <Stack spacing={2}>
        <DeliveryChannelsSection
          channels={{
            inApp: channels.in_app,
            email: channels.email,
            push: channels.push,
          }}
          onChange={(key, value) =>
            handleUpdateSettings({
              [key]: value,
            })
          }
          Toggle={Toggle}
          disabled={updateSettings.isPending}
        />

        <NotificationCategoriesSection
          categories={categories}
          onToggle={handleCategoryToggle}
          disabled={updateCategories.isPending}
        />

        <QuietHoursSection
          quiet={{
            enabled: quietHours.enabled,
            start: quietHours.start,
            end: quietHours.end,
          }}
          onChange={(data) => handleUpdateSettings(data)}
          onConfigure={() => setQuietHoursDialogOpen(true)}
          disabled={updateSettings.isPending}
        />

        <DigestSection
          digest={digest}
          onChange={(data) => handleUpdateSettings(data)}
          emailEnabled={channels.email}
          disabled={updateSettings.isPending}
        />
      </Stack>

      <QuietHoursDialog
        open={quietHoursDialogOpen}
        onClose={() => setQuietHoursDialogOpen(false)}
        onSave={handleSaveQuietHours}
        initialValues={{
          start: quietHours.start,
          end: quietHours.end,
        }}
        isPending={updateSettings.isPending}
      />
    </Box>
  );
}
