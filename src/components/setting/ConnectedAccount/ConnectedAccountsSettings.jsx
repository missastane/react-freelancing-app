import { Box, Chip, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useEffect, useMemo, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useRole } from "../../../context/RoleContext";
import { useConnectedAccounts, useDisconnectAccount } from "../../../hooks/auth/useConnectedAccounts";
import { useNotification } from "../../../hooks/useNotification";

import SettingsSectionHeader from "../shared/SettingsSectionHeader";
import ConnectedAccountNotice from "./components/ConnectedAccountNotice";
import ConnectedAccountList from "./components/ConnectedAccountList";
import { useConnectAccountRedirect } from "../../../hooks/auth/useConnectAccountRedirect";

export default function ConnectedAccountSettings() {
    const { t } = useTranslation();
    const { activeRole } = useRole();
    const { showNotification } = useNotification();
    const location = useLocation();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const processedCallback = useRef(false);

    const { data, isLoading } = useConnectedAccounts();
    const connectMutation = useConnectAccountRedirect();
    const disconnectMutation = useDisconnectAccount();

    const isFreelancer = activeRole === "freelancer";

    // Convert the API array into an object keyed by provider.
    const accounts = useMemo(() => {
        const connectedAccounts = data?.data ?? [];

        return Object.fromEntries(
            connectedAccounts.map((account) => [
                account.provider,
                account,
            ])
        );
    }, [data]);

    const connectedCount = Object.keys(accounts).length;

    const providers = [
        {
            key: "google",
            name: "Google",
            description: t("settings.connectedAccounts.providers.google.description"),
            recommended: true,
        },
        {
            key: "github",
            name: "GitHub",
            description: isFreelancer
                ? t("settings.connectedAccounts.providers.github.freelancerDescription")
                : t("settings.connectedAccounts.providers.github.employerDescription"),
            recommended: isFreelancer,
        },
        {
            key: "linkedin-openid",
            name: "LinkedIn",
            description: isFreelancer
                ? t("settings.connectedAccounts.providers.linkedin.freelancerDescription")
                : t("settings.connectedAccounts.providers.linkedin.employerDescription"),
            recommended: !isFreelancer,
        },
    ];

    const handleDisconnect = async (provider) => {
        try {
            const response = await disconnectMutation.mutateAsync(provider);

            showNotification(response.message, "success");
        } catch (error) {
            showNotification(
                error?.response?.data?.message ||
                t("common.generalError"),
                "error"
            );
        }
    };

    const handleConnect = async (provider) => {
        try {
            const redirectUrl = await connectMutation.mutateAsync(provider);

            window.location.assign(redirectUrl);
        } catch (error) {
            showNotification(
                error?.response?.data?.message ||
                t("common.generalError"),
                "error"
            );
        }
    };

    useEffect(() => {
        const params = new URLSearchParams(location.search);

        const flow = params.get("flow");
        const connection = params.get("connection");

        if (
            flow !== "connect" ||
            !["success", "error"].includes(connection) ||
            processedCallback.current
        ) {
            return;
        }

        processedCallback.current = true;

        if (connection === "success") {
            showNotification(
                t("settings.connectedAccounts.connectSuccess"),
                "success"
            );

            queryClient.invalidateQueries({
                queryKey: ["auth", "connected-accounts"],
            });
        } else {
            showNotification(
                t("settings.connectedAccounts.connectError"),
                "error"
            );
        }

        navigate(location.pathname, { replace: true });
    }, [
        location.pathname,
        location.search,
        navigate,
        queryClient,
        showNotification,
        t,
    ]);

    return (
        <Box>
            <SettingsSectionHeader
                title={t("settings.connectedAccounts.title")}
                subtitle={t("settings.connectedAccounts.subtitle")}
                right={
                    <Chip
                        size="small"
                        label={t("settings.connectedAccounts.connectedCount", {
                            count: connectedCount,
                        })}
                    />
                }
            />

            <Stack spacing={2}>
                <ConnectedAccountNotice />

                <ConnectedAccountList
                    providers={providers}
                    accounts={accounts}
                    onConnect={handleConnect}
                    onDisconnect={handleDisconnect}
                    isConnecting={
                        connectMutation.isPending
                            ? connectMutation.variables
                            : null
                    }
                    isDisconnecting={
                        disconnectMutation.isPending
                            ? disconnectMutation.variables
                            : null
                    }
                />
            </Stack>
        </Box>
    );
}