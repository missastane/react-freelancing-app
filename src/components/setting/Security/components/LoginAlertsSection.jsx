import * as React from "react";
import {
    Alert,
    Button,
    CircularProgress,
    Divider,
    Stack,
    Switch,
} from "@mui/material";
import ShieldIcon from "@mui/icons-material/Shield";
import { useTranslation } from "react-i18next";

import SecurityRow from "../shared/SecurityRow";
import SecuritySectionCard from "../shared/SecuritySectionCard";
import {
    useUserSettings,
    useUpdateUserSettings,
} from "../../../../hooks/profile/useUserSettings";
import { useNotification } from "../../../../hooks/useNotification";

const LoginAlertsSection = () => {
    const { t } = useTranslation();
    const { showNotification } = useNotification();

    const {
        data,
        isLoading,
        isError,
        refetch,
    } = useUserSettings();

    const updateSettings = useUpdateUserSettings();

    // API response structure: { status, message, data }
    const settings = data?.data;

    const handleSettingChange = async (key, value) => {
        try {
            const response = await updateSettings.mutateAsync({
                [key]: value,
            });

            showNotification(
                response?.message || t("settings.security.loginAlerts.updateSuccess"),
                "success"
            );
        } catch {
            showNotification(
                t("settings.security.loginAlerts.updateError"),
                "error"
            );
        }
    };

    return (
        <SecuritySectionCard
            title={t("settings.security.loginAlerts.title")}
            subtitle={t("settings.security.loginAlerts.subtitle")}
            icon={<ShieldIcon fontSize="small" />}
        >
            {isLoading ? (
                <Stack alignItems="center" py={3}>
                    <CircularProgress size={24} />
                </Stack>
            ) : isError ? (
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
                    {t("settings.security.loginAlerts.loadError")}
                </Alert>
            ) : (
                <Stack spacing={1}>
                    <SecurityRow
                        title={t("settings.security.loginAlerts.emailTitle")}
                        desc={t("settings.security.loginAlerts.emailDescription")}
                        action={
                            <Switch
                                checked={Boolean(settings?.login_alerts_email)}
                                disabled={updateSettings.isPending}
                                onChange={(e) =>
                                    handleSettingChange(
                                        "login_alerts_email",
                                        e.target.checked
                                    )
                                }
                            />
                        }
                    />

                    <Divider />

                    <SecurityRow
                        title={t("settings.security.loginAlerts.inAppTitle")}
                        desc={t("settings.security.loginAlerts.inAppDescription")}
                        action={
                            <Switch
                                checked={Boolean(settings?.login_alerts_in_app)}
                                disabled={updateSettings.isPending}
                                onChange={(e) =>
                                    handleSettingChange(
                                        "login_alerts_in_app",
                                        e.target.checked
                                    )
                                }
                            />
                        }
                    />
                </Stack>
            )}
        </SecuritySectionCard>
    );
};

export default LoginAlertsSection;