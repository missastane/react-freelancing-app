
import React, { useMemo, useState } from "react";
import {
    Alert,
    Box,
    Button,
    Checkbox,
    FormControlLabel,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";

import { useTranslation } from "react-i18next";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useVerifyTwoFactorLogin } from "../../hooks/auth/useVerifyTwoFactorLogin";
import { createTwoFactorLoginSchema } from "../../schemas/auth/twoFactorLoginSchema";

const TwoFactorLoginForm = ({
    challengeToken,
    onSuccess,
    onBack,
}) => {
    const { t } = useTranslation();

    const [verificationMethod, setVerificationMethod] = useState("authenticator");
    const [flowError, setFlowError] = useState(null);

    const verifyMutation = useVerifyTwoFactorLogin();

    const twoFactorSchema = useMemo(
        () => createTwoFactorLoginSchema(t, verificationMethod),
        [t, verificationMethod]
    );

    const {
        register,
        handleSubmit,
        reset,
        watch,
        control,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(twoFactorSchema),
        mode: "onChange",
        defaultValues: {
            code: "",
            trust_device: false,
            device_name: "",
        },
    });

    const trustDevice = watch("trust_device");

    const handleVerificationMethodChange = (method) => {
        setVerificationMethod(method);
        reset();
        verifyMutation.reset();
        setFlowError(null);
    };

    const handleVerify = (values) => {
        setFlowError(null);

        const payload = {
            challenge_token: challengeToken,
            code: values.code.trim(),
            trust_device: values.trust_device,
        };

        if (values.trust_device && values.device_name?.trim()) {
            payload.device_name = values.device_name.trim();
        }

        verifyMutation.mutate(payload, {
            onSuccess: (response) => {
                const accessToken = response?.data?.access_token;

                if (!accessToken) {
                    setFlowError(t("auth.login.unexpectedResponse"));
                    return;
                }

                onSuccess(accessToken);
            },
        });
    };

    const errorMessage =
        verifyMutation.error?.response?.data?.message ||
        t("auth.login.twoFactor.generalError");

    return (
        <Box component="form" onSubmit={handleSubmit(handleVerify)}>
            <Stack spacing={2.2}>
                <Typography variant="body2" color="text.secondary">
                    {verificationMethod === "authenticator"
                        ? t("auth.login.twoFactor.authenticatorDescription")
                        : t("auth.login.twoFactor.recoveryDescription")}
                </Typography>

                <Box sx={{ display: "flex", gap: 1 }}>
                    <Button
                        fullWidth
                        variant={
                            verificationMethod === "authenticator"
                                ? "contained"
                                : "outlined"
                        }
                        onClick={() =>
                            handleVerificationMethodChange("authenticator")
                        }
                        type="button"
                    >
                        {t("auth.login.twoFactor.authenticator")}
                    </Button>

                    <Button
                        fullWidth
                        variant={
                            verificationMethod === "recovery"
                                ? "contained"
                                : "outlined"
                        }
                        onClick={() =>
                            handleVerificationMethodChange("recovery")
                        }
                        type="button"
                    >
                        {t("auth.login.twoFactor.recoveryCode")}
                    </Button>
                </Box>

                <TextField
                    {...register("code")}
                    label={
                        verificationMethod === "authenticator"
                            ? t("auth.login.twoFactor.authenticatorCode")
                            : t("auth.login.twoFactor.recoveryCode")
                    }
                    placeholder={
                        verificationMethod === "authenticator"
                            ? "000000"
                            : "A1B2C3D4E5"
                    }
                    autoComplete="one-time-code"
                    error={!!errors.code}
                    helperText={errors.code?.message}
                    inputProps={{
                        inputMode:
                            verificationMethod === "authenticator"
                                ? "numeric"
                                : "text",
                        maxLength:
                            verificationMethod === "authenticator"
                                ? 6
                                : 10,
                    }}
                />

                <Controller
                    name="trust_device"
                    control={control}
                    render={({ field }) => (
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={Boolean(field.value)}
                                    onChange={(event) =>
                                        field.onChange(event.target.checked)
                                    }
                                    size="small"
                                />
                            }
                            label={
                                <Typography variant="body2">
                                    {t("auth.login.twoFactor.trustDevice")}
                                </Typography>
                            }
                        />
                    )}
                />

                {trustDevice && (
                    <TextField
                        {...register("device_name")}
                        label={t("auth.login.twoFactor.deviceName")}
                        placeholder={t(
                            "auth.login.twoFactor.deviceNamePlaceholder"
                        )}
                        error={!!errors.device_name}
                        helperText={errors.device_name?.message}
                        inputProps={{ maxLength: 100 }}
                    />
                )}

                {(verifyMutation.isError || flowError) && (
                    <Alert severity="error">
                        {flowError || errorMessage}
                    </Alert>
                )}

                <Button
                    type="submit"
                    size="large"
                    variant="contained"
                    sx={{ py: 1.2 }}
                    disabled={verifyMutation.isPending}
                >
                    {verifyMutation.isPending
                        ? t("auth.login.twoFactor.verifying")
                        : t("auth.login.twoFactor.verify")}
                </Button>

                <Button
                    type="button"
                    variant="text"
                    startIcon={<ArrowBackOutlinedIcon />}
                    onClick={onBack}
                >
                    {t("auth.login.twoFactor.backToLogin")}
                </Button>
            </Stack>
        </Box>
    );
};

export default TwoFactorLoginForm;
