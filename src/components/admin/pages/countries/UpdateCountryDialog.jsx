
import { useEffect } from "react";

import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Stack,
    TextField,
} from "@mui/material";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";

import { updateAdminCountrySchema } from "../../../../schemas/admin/admin-country.schema";
import BaseDialog from "../../../common/BaseDialog";
import { useAdminCountry } from "../../../../hooks/admin/country/useAdminCountry";
import { useUpdateAdminCountry } from "../../../../hooks/admin/country/useUpdateAdminCountry";
import { useNotification } from "../../../../hooks/useNotification";

const defaultValues = {
    name: "",
    code: "",
};

export default function UpdateCountryDialog({
    open,
    countryId,
    onClose,
}) {
    const { t } = useTranslation();
    const { showNotification } = useNotification();

    const {
        data: countryResponse,
        isLoading: isCountryLoading,
        isError: isCountryError,
        error: countryError,
        refetch,
    } = useAdminCountry(open ? countryId : null);

    const country = countryResponse?.data?.data ??
        countryResponse?.data ??
        countryResponse;

    const {
        mutateAsync,
        isPending,
        isError,
        error,
        reset: resetMutation,
    } = useUpdateAdminCountry();

    const {
        register,
        handleSubmit,
        reset,
        setError,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(updateAdminCountrySchema(t)),
        defaultValues,
    });

    useEffect(() => {
        if (open && country) {
            reset({
                name: country.name ?? "",
                code: country.code ?? "",
            });

            resetMutation();
        }
    }, [open, country, reset, resetMutation]);

    const handleClose = () => {
        if (isPending) return;

        reset(defaultValues);
        resetMutation();
        onClose();
    };

    const handleSuccessClose = () => {
        reset(defaultValues);
        resetMutation();
        onClose();
    };

    const onSubmit = async (values) => {
        resetMutation();

        try {
            const response = await mutateAsync({
                countryId,
                data: values,
            });

            showNotification(response.message, "success");
            handleSuccessClose();

        } catch (err) {
            const validationErrors = err?.response?.data?.errors;

            if (err?.response?.status === 422 && validationErrors) {
                Object.entries(validationErrors).forEach(
                    ([field, messages]) => {
                        setError(field, {
                            type: "server",
                            message: messages?.[0],
                        });
                    }
                );

                showNotification(
                    err?.response?.data?.message ||
                        t("common.generalError"),
                    "error"
                );
            }
        }
    };

    return (
        <BaseDialog
            open={open}
            onClose={handleClose}
            title={t("admin.countries.update.title")}
            subtitle={t("admin.countries.update.subtitle")}
            maxWidth="sm"
            showCloseButton
            closeButtonDisabled={isPending}
            contentSx={{
                pt: 2,
                pb: 3,
            }}
            actions={
                <>
                    <Button
                        onClick={handleClose}
                        color="inherit"
                        disabled={isPending}
                    >
                        {t("common.cancel")}
                    </Button>

                    <Button
                        type="submit"
                        form="update-country-form"
                        variant="contained"
                        disabled={
                            isPending ||
                            isCountryLoading ||
                            isCountryError ||
                            !country
                        }
                        startIcon={
                            isPending ? (
                                <CircularProgress
                                    size={18}
                                    color="inherit"
                                />
                            ) : null
                        }
                    >
                        {isPending
                            ? t("admin.countries.update.updating")
                            : t("common.save")}
                    </Button>
                </>
            }
            actionsSx={{
                px: 3,
                py: 2,
            }}
        >
            {isCountryLoading ? (
                <Box
                    display="flex"
                    justifyContent="center"
                    py={5}
                >
                    <CircularProgress />
                </Box>
            ) : isCountryError ? (
                <Alert
                    severity="error"
                    action={
                        <Button
                            color="inherit"
                            size="small"
                            onClick={() => refetch()}
                        >
                            {t("common.retry")}
                        </Button>
                    }
                >
                    {countryError?.response?.data?.message ||
                        t("admin.countries.update.loadError")}
                </Alert>
            ) : country ? (
                <Stack
                    component="form"
                    id="update-country-form"
                    onSubmit={handleSubmit(onSubmit)}
                    spacing={2.5}
                >
                    <TextField
                        label={t("admin.countries.fields.name")}
                        fullWidth
                        autoFocus
                        {...register("name")}
                        error={!!errors.name}
                        helperText={errors.name?.message}
                    />

                    <TextField
                        label={t("admin.countries.fields.code")}
                        fullWidth
                        {...register("code")}
                        error={!!errors.code}
                        helperText={errors.code?.message}
                        slotProps={{
                            htmlInput: {
                                maxLength: 2,
                            },
                        }}
                    />

                    {isError && (
                        <Alert severity="error">
                            {error?.response?.data?.message ||
                                t("admin.countries.update.error")}
                        </Alert>
                    )}
                </Stack>
            ) : null}
        </BaseDialog>
    );
}
