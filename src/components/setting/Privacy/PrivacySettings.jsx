
import React from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";

import { useRole } from "../../../context/RoleContext";
import { useNotification } from "../../../hooks/useNotification";
import {
  usePrivacySettings,
  useUpdatePrivacySettings,
} from "../../../hooks/profile/use-user-privacy-setting";

import SettingsSectionHeader from "../shared/SettingsSectionHeader";

import ProfileVisibilitySection from "./components/ProfileVisibilitySection";
import MessagingSection from "./components/MessagingSection";
import PresenceSection from "./components/PresenceSection";
import DisplayedInformationSection from "./components/DisplayedInformationSection";

const PrivacySettings = () => {
  const { t } = useTranslation();
  const { activeRole } = useRole();
  const { showNotification } = useNotification();

  const [settings, setSettings] = React.useState(null);
  const [savedSettings, setSavedSettings] = React.useState(null);

  const {
    data: privacyResponse,
    isLoading,
    isError,
  } = usePrivacySettings(activeRole);

  const updatePrivacySettings = useUpdatePrivacySettings();

  const serverSettings = privacyResponse?.data;

  React.useEffect(() => {
    if (!serverSettings || serverSettings.role !== activeRole) {
      return;
    }

    const normalizedSettings = {
      shared: serverSettings.shared,
      role_settings: serverSettings.role_settings,
    };

    setSettings(normalizedSettings);
    setSavedSettings(normalizedSettings);
  }, [serverSettings, activeRole]);

  const handleSharedChange = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      shared: {
        ...prev.shared,
        [key]: value,
      },
    }));
  };

  const handleRoleSettingChange = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      role_settings: {
        ...prev.role_settings,
        [key]: value,
      },
    }));
  };

  const handleReset = () => {
    if (savedSettings) {
      setSettings({
        shared: { ...savedSettings.shared },
        role_settings: { ...savedSettings.role_settings },
      });
    }
  };

  const handleSave = async () => {
    try {
      const roleSettings = { ...settings.role_settings };

      if (activeRole === "freelancer") {
        delete roleSettings.show_company_profile;
      } else if (activeRole === "employer") {
        delete roleSettings.profile_visibility;
        delete roleSettings.show_hourly_rate;
        delete roleSettings.show_availability;
      } else if (activeRole === "admin") {
        Object.keys(roleSettings).forEach((key) => {
          if (key !== "allow_search_indexing") {
            delete roleSettings[key];
          }
        });
      }

      const payload = {
        shared: settings.shared,
        role_settings: roleSettings,
      };

      const response = await updatePrivacySettings.mutateAsync(payload);

      showNotification(response?.message, "success");
    } catch (error) {
      showNotification(
        error?.response?.data?.message || t("settings.privacy.saveError"),
        "error"
      );
    }
  };

  if (!["freelancer", "employer"].includes(activeRole)) {
    return null;
  }

  if (isError) {
    return (
      <Typography color="error">
        {t("settings.privacy.loadError")}
      </Typography>
    );
  }

  if (isLoading || !settings) {
    return null;
  }

  return (
    <Box>
      <SettingsSectionHeader
        title={t("settings.privacy.title")}
        subtitle={t("settings.privacy.subtitle")}
      />

      <Stack spacing={2.5}>
        <ProfileVisibilitySection
          role={activeRole}
          roleSettings={settings.role_settings}
          onRoleSettingChange={handleRoleSettingChange}
        />

        <MessagingSection
          sharedSettings={settings.shared}
          onSharedChange={handleSharedChange}
        />

        <PresenceSection
          sharedSettings={settings.shared}
          onSharedChange={handleSharedChange}
        />

        <DisplayedInformationSection
          role={activeRole}
          sharedSettings={settings.shared}
          roleSettings={settings.role_settings}
          onSharedChange={handleSharedChange}
          onRoleSettingChange={handleRoleSettingChange}
        />

        <Stack
          direction="row"
          justifyContent="flex-end"
          spacing={1.5}
          sx={{ pt: 1 }}
        >
          <Button
            variant="outlined"
            onClick={handleReset}
            disabled={updatePrivacySettings.isPending}
          >
            {t("settings.privacy.reset")}
          </Button>

          <Button
            variant="contained"
            onClick={handleSave}
            disabled={updatePrivacySettings.isPending}
          >
            {updatePrivacySettings.isPending
              ? t("settings.privacy.saving")
              : t("settings.privacy.saveChanges")}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default PrivacySettings;
