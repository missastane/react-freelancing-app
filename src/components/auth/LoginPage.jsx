
import React, { useEffect, useMemo, useState } from "react";
import {
    Alert,
    Box,
    Button,
    Checkbox,
    Divider,
    FormControlLabel,
    IconButton,
    InputAdornment,
    Link,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AuthLayout from "./AuthLayout";
import { useLogin } from "../../hooks/auth/useLogin";
import { useAuth } from "../../context/AuthContext";
import TwoFactorLoginForm from "./TwoFactorLoginForm";
import { createLoginSchema } from "../../schemas/auth/loginSchema";
import GoogleOAuthButton from "./OAuth/GoogleOAuthButton";
import GitHubOAuthButton from "./OAuth/GitHubOAuthButton";
import LinkedInOAuthButton from "./OAuth/LinkedInOAuthButton";

export default function LoginPage() {
    const [show, setShow] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const [challengeToken, setChallengeToken] = useState(null);
    const [loginFlowError, setLoginFlowError] = useState(null);

    const navigate = useNavigate();
    const { t } = useTranslation();

    const loginSchema = useMemo(
        () => createLoginSchema(t),
        [t]
    );

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(loginSchema),
        mode: "onChange",
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const {
        isAuthenticated,
        isInitializing,
        startAuth,
    } = useAuth();

    const loginMutation = useLogin();

    useEffect(() => {
        if (isAuthenticated && !isInitializing) {
            navigate("/dashboard", { replace: true });
        }
    }, [isAuthenticated, isInitializing, navigate]);

    const onSubmit = (values) => {
        setLoginFlowError(null);

        loginMutation.mutate(
            {
                email: values.email.trim(),
                password: values.password,
                client_type: "web",
                remember_me: rememberMe,
            },
            {
                onSuccess: (response) => {
                    const data = response?.data;

                    if (data?.access_token) {
                        startAuth(data.access_token);
                        return;
                    }

                    if (
                        data?.requires_two_factor === true &&
                        data?.challenge_token
                    ) {
                        setChallengeToken(data.challenge_token);
                        return;
                    }

                    setLoginFlowError(
                        t("auth.login.unexpectedResponse")
                    );
                },
            }
        );
    };

    const handleBackToLogin = () => {
        setChallengeToken(null);
        setLoginFlowError(null);
        loginMutation.reset();
    };

    const loginErrorMessage =
        loginMutation.error?.response?.data?.message ||
        t("auth.login.generalError");

    return (
        <AuthLayout
            title={
                challengeToken
                    ? t("auth.login.twoFactor.title")
                    : t("auth.login.pageTitle")
            }
            subtitle={
                challengeToken
                    ? t("auth.login.twoFactor.subtitle")
                    : t("auth.login.pageSubtitle")
            }
        >
            {!challengeToken ? (
                <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                    <Stack spacing={2.2}>
                        <TextField
                            {...register("email")}
                            label={t("common.emailAddress")}
                            type="email"
                            placeholder="example@email.com"
                            error={!!errors.email}
                            helperText={errors.email?.message}
                            autoComplete="email"
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <EmailOutlinedIcon fontSize="small" />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        <TextField
                            {...register("password")}
                            label={t("common.password")}
                            type={show ? "text" : "password"}
                            error={!!errors.password}
                            helperText={errors.password?.message}
                            autoComplete="current-password"
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() => setShow((s) => !s)}
                                                edge="end"
                                                type="button"
                                                aria-label={
                                                    show
                                                        ? t("common.hidePassword")
                                                        : t("common.showPassword")
                                                }
                                            >
                                                {show
                                                    ? <VisibilityOffOutlinedIcon />
                                                    : <VisibilityOutlinedIcon />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        {(loginMutation.isError || loginFlowError) && (
                            <Alert severity="error">
                                {loginFlowError || loginErrorMessage}
                            </Alert>
                        )}

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                flexWrap: "wrap",
                            }}
                        >
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        size="small"
                                        checked={rememberMe}
                                        onChange={(event) =>
                                            setRememberMe(event.target.checked)
                                        }
                                    />
                                }
                                label={
                                    <Typography variant="body2">
                                        {t("auth.login.rememberMe")}
                                    </Typography>
                                }
                            />

                            <Link
                                component={RouterLink}
                                to="/auth/forgot-password"
                                underline="hover"
                                sx={{ fontSize: 13 }}
                            >
                                {t("auth.login.forgotPassword")}
                            </Link>
                        </Box>

                        <Button
                            type="submit"
                            size="large"
                            variant="contained"
                            sx={{ py: 1.2 }}
                            disabled={
                                loginMutation.isPending ||
                                isInitializing
                            }
                        >
                            {loginMutation.isPending || isInitializing
                                ? t("auth.login.signingIn")
                                : t("auth.login.submit")}
                        </Button>

                        <Divider sx={{ my: 0.5 }}>
                            {t("common.or")}
                        </Divider>

                        <Stack spacing={1.5}>
                            <GoogleOAuthButton />
                            <GitHubOAuthButton />
                            <LinkedInOAuthButton />
                        </Stack>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ textAlign: "center", mt: 1 }}
                        >
                            {t("auth.login.noAccount")}{" "}
                            <Link
                                component={RouterLink}
                                to="/auth/register"
                                underline="hover"
                            >
                                {t("auth.login.createAccount")}
                            </Link>
                        </Typography>
                    </Stack>
                </Box>
            ) : (
                <TwoFactorLoginForm
                    challengeToken={challengeToken}
                    onSuccess={startAuth}
                    onBack={handleBackToLogin}
                />
            )}
        </AuthLayout>
    );
}
