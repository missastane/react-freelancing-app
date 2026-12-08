
import { useEffect, useRef, useState } from "react";
import {
    Alert,
    Box,
    Button,
    MenuItem,
    Stack,
    TextField,
} from "@mui/material";

import { useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { useAuth } from "../../context/AuthContext";
import {
    exchangeOAuthCode,
} from "../../services/oauth.service";
import {
    OAUTH_VERIFIER_STORAGE_KEY,
} from "../../utils/oauth";
import { useOAuthRegister } from "../../hooks/oauth/useOAuthRegister";

import AuthLayout from "./AuthLayout";
import TwoFactorLoginForm from "./TwoFactorLoginForm";

const OAuthCallbackPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const { startAuth, isAuthenticated, isInitializing } = useAuth();
    const registerMutation = useOAuthRegister();

    const [registrationToken, setRegistrationToken] = useState(null);
    const [challengeToken, setChallengeToken] = useState(null);
    const [role, setRole] = useState("2");
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const hasExchanged = useRef(false);

    useEffect(() => {
        if (hasExchanged.current) return;

        hasExchanged.current = true;

        const handleCallback = async () => {
            const code = searchParams.get("code");
            const codeVerifier = sessionStorage.getItem(
                OAUTH_VERIFIER_STORAGE_KEY
            );

            if (!code || !codeVerifier) {
                setError(t("auth.oauth.callbackInvalid"));
                setIsLoading(false);
                sessionStorage.removeItem(OAUTH_VERIFIER_STORAGE_KEY);
                return;
            }

            try {
                const response = await exchangeOAuthCode(
                    code,
                    codeVerifier
                );

                const data = response?.data;

                if (
                    data?.next_step === "complete_registration" &&
                    data?.registration_token
                ) {
                    setRegistrationToken(data.registration_token);
                    return;
                }

                if (
                    data?.requires_two_factor &&
                    data?.challenge_token
                ) {
                    setChallengeToken(data.challenge_token);
                    return;
                }

                if (data?.access_token) {
                    startAuth(data.access_token);
                    return;
                }

                setError(t("auth.oauth.unexpectedResponse"));
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    t("auth.oauth.callbackFailed")
                );
            } finally {
                sessionStorage.removeItem(OAUTH_VERIFIER_STORAGE_KEY);
                setIsLoading(false);
            }
        };

        handleCallback();
    }, [searchParams, startAuth, t]);

    useEffect(() => {
        if (isAuthenticated && !isInitializing) {
            navigate("/dashboard", { replace: true });
        }
    }, [isAuthenticated, isInitializing, navigate]);

    const handleRegister = async (event) => {
        event.preventDefault();

        setError(null);

        try {
            const response = await registerMutation.mutateAsync({
                registration_token: registrationToken,
                role: Number(role),
            });

            const data = response?.data;

            if (data?.access_token) {
                startAuth(data.access_token);
                return;
            }

            if (
                data?.requires_two_factor &&
                data?.challenge_token
            ) {
                setChallengeToken(data.challenge_token);
                setRegistrationToken(null);
                return;
            }

            setError(t("auth.oauth.unexpectedResponse"));
        } catch (err) {
            setError(
                err.response?.data?.message ||
                t("auth.oauth.registrationFailed")
            );
        }
    };

    if (isLoading) {
        return (
            <AuthLayout
                title={t("auth.oauth.processingTitle")}
                subtitle={t("auth.oauth.processingSubtitle")}
            >
                <Stack spacing={2}>
                    <Alert severity="info">
                        {t("auth.oauth.processing")}
                    </Alert>
                </Stack>
            </AuthLayout>
        );
    }

    if (challengeToken) {
        return (
            <AuthLayout
                title={t("auth.login.twoFactor.title")}
                subtitle={t("auth.login.twoFactor.subtitle")}
            >
                <TwoFactorLoginForm
                    challengeToken={challengeToken}
                    onSuccess={startAuth}
                    onBack={() => navigate("/auth/login", { replace: true })}
                />
            </AuthLayout>
        );
    }

    if (error && !registrationToken) {
        return (
            <AuthLayout
                title={t("auth.oauth.errorTitle")}
                subtitle={t("auth.oauth.errorSubtitle")}
            >
                <Stack spacing={2}>
                    <Alert severity="error">
                        {error}
                    </Alert>

                    <Button
                        variant="contained"
                        onClick={() => navigate("/auth/login", {
                            replace: true,
                        })}
                    >
                        {t("auth.oauth.backToLogin")}
                    </Button>
                </Stack>
            </AuthLayout>
        );
    }

    if (registrationToken) {
        return (
            <AuthLayout
                title={t("auth.oauth.completeRegistrationTitle")}
                subtitle={t("auth.oauth.completeRegistrationSubtitle")}
            >
                <Box component="form" onSubmit={handleRegister}>
                    <Stack spacing={2.2}>
                        {error && (
                            <Alert severity="error">
                                {error}
                            </Alert>
                        )}

                        <TextField
                            select
                            fullWidth
                            label={t("auth.register.role")}
                            value={role}
                            onChange={(event) => setRole(event.target.value)}
                        >
                            <MenuItem value="2">
                                {t("auth.register.freelancer")}
                            </MenuItem>

                            <MenuItem value="1">
                                {t("auth.register.client")}
                            </MenuItem>
                        </TextField>

                        <Button
                            type="submit"
                            size="large"
                            variant="contained"
                            sx={{ py: 1.2 }}
                            disabled={registerMutation.isPending}
                        >
                            {registerMutation.isPending
                                ? t("auth.oauth.completingRegistration")
                                : t("auth.oauth.completeRegistration")}
                        </Button>
                    </Stack>
                </Box>
            </AuthLayout>
        );
    }

    return null;
};

export default OAuthCallbackPage;
