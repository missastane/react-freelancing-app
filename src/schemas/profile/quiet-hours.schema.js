import { z } from "zod";

export const quietHoursSchema = (t) =>
  z
    .object({
      start: z
        .string()
        .min(1, t("settings.notifications.quietHours.dialog.validation.startRequired"))
        .regex(
          /^([01]\d|2[0-3]):[0-5]\d$/,
          t("settings.notifications.quietHours.dialog.validation.invalidTime")
        ),

      end: z
        .string()
        .min(1, t("settings.notifications.quietHours.dialog.validation.endRequired"))
        .regex(
          /^([01]\d|2[0-3]):[0-5]\d$/,
          t("settings.notifications.quietHours.dialog.validation.invalidTime")
        ),
    })
    .refine((values) => values.start !== values.end, {
      path: ["end"],
      message: t("settings.notifications.quietHours.dialog.validation.differentTimes"),
    });