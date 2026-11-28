
import { useEffect } from "react";
import {
    Alert,
    Button,
    CircularProgress,
    Stack,
    TextField,
} from "@mui/material";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";

import { updateTrustedDeviceSchema } from "../../../../schemas/auth/trusted-device.schema";
import BaseDialog from "../../../common/BaseDialog";
import { useUpdateTrustedDevice } from "../../../../hooks/auth/useUpdateTrustedDevice";
import { useNotification } from "../../../../hooks/useNotification";

const defaultValues = {
    device_name: "",
};

export default function UpdateTrustedDeviceDialog({
    open,
    device,
    onClose,
}) {
    const { t } = useTranslation();
    const { showNotification } = useNotification();

    const {
        mutateAsync,
        isPending,
        isError,
        error,
        reset: resetMutation,
    } = useUpdateTrustedDevice();

    const {
        register,
        handleSubmit,
        reset,
        setError,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(updateTrustedDeviceSchema(t)),
        defaultValues,
    });

    useEffect(() => {
        if (open && device) {
            reset({
                device_name: device.device_name ?? "",
            });

            resetMutation();
        }
    }, [open, device, reset, resetMutation]);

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
                deviceId: device.id,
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
            title={t("settings.security.trustedDevices.update.title")}
            subtitle={t("settings.security.trustedDevices.update.subtitle")}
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
                        form="update-trusted-device-form"
                        variant="contained"
                        disabled={isPending || !device}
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
                            ? t("settings.security.trustedDevices.update.updating")
                            : t("common.save")}
                    </Button>
                </>
            }
            actionsSx={{
                px: 3,
                py: 2,
            }}
        >
            <Stack
                component="form"
                id="update-trusted-device-form"
                onSubmit={handleSubmit(onSubmit)}
                spacing={2.5}
            >
                <TextField
                    label={t("settings.security.trustedDevices.fields.deviceName")}
                    fullWidth
                    autoFocus
                    {...register("device_name")}
                    error={!!errors.device_name}
                    helperText={errors.device_name?.message}
                />

                {isError && (
                    <Alert severity="error">
                        {error?.response?.data?.message ||
                            t("settings.security.trustedDevices.update.error")}
                    </Alert>
                )}
            </Stack>
        </BaseDialog>
    );
}
