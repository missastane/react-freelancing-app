
import { Divider, Stack } from "@mui/material";
import * as React from "react";
import { useTranslation } from "react-i18next";

import NotificationSectionCard from "../shared/NotificationSectionCard";
import NotificationSettingRow from "../shared/NotificationSettingRow";

export default function DeliveryChannelsSection({
  channels,
  onChange,
  Toggle,
  disabled,
}) {
  const { t } = useTranslation();

  const channelItems = [
    {
      key: "inApp",
      title: t("settings.notifications.channels.inApp.title"),
      desc: t("settings.notifications.channels.inApp.desc"),
      disabled: false,
    },
    {
      key: "email",
      title: t("settings.notifications.channels.email.title"),
      desc: t("settings.notifications.channels.email.desc"),
      disabled: false,
    },
    {
      key: "push",
      title: t("settings.notifications.channels.push.title"),
      desc: t("settings.notifications.channels.push.desc"),
      disabled: true,
    },
  ];

  return (
    <NotificationSectionCard
      title={t("settings.notifications.channels.title")}
      subtitle={t("settings.notifications.channels.subtitle")}
    >
      <Stack spacing={1}>
        {channelItems.map((channel, index) => (
          <React.Fragment key={channel.key}>
            <NotificationSettingRow
              title={channel.title}
              desc={channel.desc}
              disabled={channel.disabled}
              action={
                <Toggle
                  checked={Boolean(channels[channel.key])}
                  disabled={channel.disabled || disabled}
                  onChange={(e) =>
                    onChange(
                      channel.key === "inApp"
                        ? "in_app_enabled"
                        : "email_enabled",
                      e.target.checked
                    )
                  }
                />
              }
            />

            {index !== channelItems.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </Stack>
    </NotificationSectionCard>
  );
}
