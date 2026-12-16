
import { z } from "zod";

export const createAdminCountrySchema = (t) =>
    z.object({
        name: z
            .string()
            .trim()
            .min(2, t("admin.countries.validation.nameMin"))
            .max(100, t("admin.countries.validation.nameMax")),

        code: z
            .string()
            .trim()
            .refine(
                (value) => value === "" || /^[A-Za-z]{2}$/.test(value),
                t("admin.countries.validation.codeInvalid")
            )
            .transform((value) => value ? value.toUpperCase() : null),
    });


export const updateAdminCountrySchema = (t) =>
    createAdminCountrySchema(t);

