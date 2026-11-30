import { Chip, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";

import NotificationSettingRow from "./NotificationSettingRow";

export default function NotificationCategoryRow({
  category,
  details,
  onChange,
  Toggle,
  disabled,
}) {
  const { t } = useTranslation();
  const locked = Boolean(category.locked);

  return (
    <NotificationSettingRow
      title={details?.title ?? category.category}
      desc={details?.desc}
      action={
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          {locked ? (
            <Chip
              label={t("settings.notifications.categories.alwaysOn")}
              size="small"
            />
          ) : null}

          <Toggle
            checked={Boolean(category.enabled)}
            disabled={locked || disabled}
            onChange={onChange}
          />
        </Stack>
      }
    />
  );
}