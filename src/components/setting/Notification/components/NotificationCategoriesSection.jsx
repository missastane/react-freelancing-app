
import { Divider, Stack, Switch, Chip, Button } from "@mui/material";
import * as React from "react";
import { useTranslation } from "react-i18next";

import NotificationSectionCard from "../shared/NotificationSectionCard";
import NotificationCategoryRow from "../shared/NotificationCategoryRow";
import { notificationCategoryDetails } from "../data/notification-categories";

export default function NotificationCategoriesSection({
  categories,
  onToggle,
  disabled,
  onToggleAll,
  isUpdating,

}) {
  const { t } = useTranslation();

  return (
    <NotificationSectionCard
      title={t("settings.notifications.categories.title")}
      subtitle={t("settings.notifications.categories.subtitle")}
      up={
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          alignItems={{ xs: "stretch", sm: "center" }}
          justifyContent="space-between"
          mb={2}
        >
          <Chip
            size="small"
            label={t("settings.notifications.enabledCount", {
              count: categories.filter((category) => category.enabled).length,
            })}
          />

          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              variant="outlined"
              disabled={isUpdating}
              onClick={() => onToggleAll(true)}
            >
              {t("settings.notifications.enableAll")}
            </Button>

            <Button
              size="small"
              variant="outlined"
              disabled={isUpdating}
              onClick={() => onToggleAll(false)}
            >
              {t("settings.notifications.disableAll")}
            </Button>
          </Stack>
        </Stack>
      }
    >


      <Stack spacing={1}>
        {categories.map((category, index) => {
          const details = notificationCategoryDetails[category.category];

          return (
            <React.Fragment key={category.category}>
              <NotificationCategoryRow
                category={category}
                details={{
                  title: details
                    ? t(details.title)
                    : category.category,
                  desc: details ? t(details.desc) : "",
                }}
                disabled={disabled}
                Toggle={Switch}
                onChange={(e) =>
                  onToggle(category.category, e.target.checked)
                }
              />

              {index !== categories.length - 1 && <Divider />}
            </React.Fragment>
          );
        })}
      </Stack>
    </NotificationSectionCard>
  );
}
