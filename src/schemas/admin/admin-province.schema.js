import { z } from "zod";

const provinceNameSchema = (t) =>
    z
        .string()
        .min(2, t("admin.provinces.validation.nameMin"))
        .max(120, t("admin.provinces.validation.nameMax"))
        .regex(
            /^[\p{L}\s\u200c\-']+$/u,
            t("admin.provinces.validation.nameInvalid")
        );

export const createAdminProvinceSchema = (t) =>
    z.object({
        name: provinceNameSchema(t),

        country_id: z
            .string()
            .min(1, t("admin.provinces.validation.countryRequired"))
            .regex(/^\d+$/, t("admin.provinces.validation.countryInvalid"))
            .transform(Number),
    });

export const updateAdminProvinceSchema = (t) =>
    z.object({
        name: provinceNameSchema(t),
    });