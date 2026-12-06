
import { Stack, Switch } from "@mui/material";
import { useTranslation } from "react-i18next";

import PrivacySectionCard from "../shared/PrivacySectionCard";
import PrivacyRow from "../shared/PrivacyRow";

const DisplayedInformationSection = ({
  role,
  sharedSettings,
  roleSettings,
  onSharedChange,
  onRoleSettingChange,
}) => {
  const { t } = useTranslation();

  const isFreelancer = role === "freelancer";
  const isPrivate =
    isFreelancer && roleSettings.profile_visibility === "private";

  return (
    <PrivacySectionCard
      title={t("settings.privacy.displayedInformation.title")}
      subtitle={t("settings.privacy.displayedInformation.subtitle")}
    >
      <Stack spacing={1}>
        {isFreelancer && (
          <>
            <PrivacyRow
              title={t("settings.privacy.displayedInformation.showHourlyRate")}
              desc={t("settings.privacy.displayedInformation.showHourlyRateDesc")}
              disabled={isPrivate}
              action={
                <Switch
                  checked={Boolean(roleSettings.show_hourly_rate)}
                  disabled={isPrivate}
                  onChange={(event) =>
                    onRoleSettingChange(
                      "show_hourly_rate",
                      event.target.checked
                    )
                  }
                />
              }
            />

            <PrivacyRow
              title={t("settings.privacy.displayedInformation.showAvailability")}
              desc={t("settings.privacy.displayedInformation.showAvailabilityDesc")}
              disabled={isPrivate}
              action={
                <Switch
                  checked={Boolean(roleSettings.show_availability)}
                  disabled={isPrivate}
                  onChange={(event) =>
                    onRoleSettingChange(
                      "show_availability",
                      event.target.checked
                    )
                  }
                />
              }
            />
          </>
        )}

        <PrivacyRow
          title={t("settings.privacy.displayedInformation.showReviews")}
          desc={t("settings.privacy.displayedInformation.showReviewsDesc")}
          disabled={isPrivate}
          action={
            <Switch
              checked={Boolean(sharedSettings.show_reviews)}
              disabled={isPrivate}
              onChange={(event) =>
                onSharedChange("show_reviews", event.target.checked)
              }
            />
          }
        />
      </Stack>
    </PrivacySectionCard>
  );
};

export default DisplayedInformationSection;
