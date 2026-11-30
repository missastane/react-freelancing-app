
import { Divider, Stack, Switch } from "@mui/material";
import * as React from "react";
import { useTranslation } from "react-i18next";

import NotificationSectionCard from "../shared/NotificationSectionCard";
import NotificationCategoryRow from "../shared/NotificationCategoryRow";
import { notificationCategoryDetails } from "../data/notification-categories";

export default function NotificationCategoriesSection({
  categories,
  onToggle,
  disabled,
}) {
  const { t } = useTranslation();

  return (
    <NotificationSectionCard
      title={t("settings.notifications.categories.title")}
      subtitle={t("settings.notifications.categories.subtitle")}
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
