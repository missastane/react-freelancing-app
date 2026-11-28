import { z } from "zod";

export const updateTrustedDeviceSchema = (t) =>
    z.object({
        device_name: z
            .string()
            .trim()
            .max(100, t("settings.security.trustedDevices.validation.deviceNameMax"))
            .transform((value) => value || null),
    });