import { useMemo } from "react";
import { Box, Chip, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";

import { useRole } from "../../../context/RoleContext";
import { useConnectedAccounts, useDisconnectAccount } from "../../../hooks/auth/useConnectedAccounts";
import { useNotification } from "../../../hooks/useNotification";

import SettingsSectionHeader from "../shared/SettingsSectionHeader";
import ConnectedAccountNotice from "./components/ConnectedAccountNotice";
import ConnectedAccountList from "./components/ConnectedAccountList";

export default function ConnectedAccountSettings() {
    const { t } = useTranslation();
    const { activeRole } = useRole();
    const { showNotification } = useNotification();

    const { data, isLoading } = useConnectedAccounts();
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

    const handleConnect = () => {
        showNotification(
            t("settings.connectedAccounts.connectComingSoon"),
            "info"
        );
    };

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