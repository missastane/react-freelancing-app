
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

const ProfileVisibilitySection = ({
  role,
  roleSettings,
  onRoleSettingChange,
}) => {
  const { t } = useTranslation();

  const isFreelancer = role === "freelancer";
  const isPrivate =
    isFreelancer && roleSettings.profile_visibility === "private";

  return (
    <PrivacySectionCard
      title={t("settings.privacy.profileVisibility.title")}
      subtitle={t("settings.privacy.profileVisibility.subtitle")}
    >
      <Stack spacing={1}>
        {isFreelancer && (
          <PrivacyRow
            title={t("settings.privacy.profileVisibility.visibility")}
            desc={t("settings.privacy.profileVisibility.visibilityDesc")}
            action={
              <FormControl size="small" sx={{ minWidth: 150 }}>
                <Select
                  value={roleSettings.profile_visibility ?? "public"}
                  onChange={(event) =>
                    onRoleSettingChange(
                      "profile_visibility",
                      event.target.value
                    )
                  }
                >
                  <MenuItem value="public">
                    {t("settings.privacy.profileVisibility.public")}
                  </MenuItem>

                  <MenuItem value="platform">
                    {t("settings.privacy.profileVisibility.platform")}
                  </MenuItem>

                  <MenuItem value="private">
                    {t("settings.privacy.profileVisibility.private")}
                  </MenuItem>
                </Select>
              </FormControl>
            }
          />
        )}

        {!isFreelancer && (
          <PrivacyRow
            title={t("settings.privacy.profileVisibility.companyProfile")}
            desc={t("settings.privacy.profileVisibility.companyProfileDesc")}
            action={
              <Switch
                checked={Boolean(roleSettings.show_company_profile)}
                onChange={(event) =>
                  onRoleSettingChange(
                    "show_company_profile",
                    event.target.checked
                  )
                }
              />
            }
          />
        )}

        <PrivacyRow
          title={t("settings.privacy.profileVisibility.searchIndexing")}
          desc={t("settings.privacy.profileVisibility.searchIndexingDesc")}
          disabled={isPrivate}
          action={
            <Switch
              checked={Boolean(roleSettings.allow_search_indexing)}
              disabled={isPrivate}
              onChange={(event) =>
                onRoleSettingChange(
                  "allow_search_indexing",
                  event.target.checked
                )
              }
            />
          }
        />

        {isPrivate && (
          <Typography variant="caption" color="text.secondary">
            {t("settings.privacy.profileVisibility.privateNotice")}
          </Typography>
        )}
      </Stack>
    </PrivacySectionCard>
  );
};

export default ProfileVisibilitySection;
