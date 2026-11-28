
import * as React from "react";
import { useTranslation } from "react-i18next";
import {
    Box,
    CircularProgress,
    Divider,
    IconButton,
    Stack,
    Typography,
    Tooltip,
    Button
} from "@mui/material";
import DevicesIcon from "@mui/icons-material/Devices";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import DeleteSweepOutlinedIcon from "@mui/icons-material/DeleteSweepOutlined";

import SecurityHintBox from "../shared/SecurityHintBox";
import SecuritySectionCard from "../shared/SecuritySectionCard";
import { useTrustedDevices } from "../../../../hooks/auth/useTrustedDevices";
import UpdateTrustedDeviceDialog from "./UpdateTrustedDeviceDialog";
import { useRevokeTrustedDevice } from "../../../../hooks/auth/useRevokeTrustedDevice";
import { useRevokeAllTrustedDevices } from "../../../../hooks/auth/useRevokeAllTrustedDevices";
import { useConfirmDialog } from "../../../../hooks/useConfirmDialog";
import { useNotification } from "../../../../hooks/useNotification";

const formatDate = (value, locale) => {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "—";

    return date.toLocaleString(locale);
};

const TrustedDevicesSection = () => {
    const { t, i18n } = useTranslation();

    const [selectedDevice, setSelectedDevice] = React.useState(null);
    const [isUpdateDialogOpen, setIsUpdateDialogOpen] = React.useState(false);

    const { confirm } = useConfirmDialog();
    const { showNotification } = useNotification();

    const revokeDeviceMutation = useRevokeTrustedDevice();
    const revokeAllDevicesMutation = useRevokeAllTrustedDevices();

    const {
        data: devicesResponse,
        isLoading,
        isError,
    } = useTrustedDevices({
        page: 1,
        perPage: 10,
    });

    const trustedDevices = devicesResponse?.data ?? [];
    const locale = i18n.resolvedLanguage || i18n.language;

    const handleEdit = (device) => {
        setSelectedDevice(device);
        setIsUpdateDialogOpen(true);
    };

    const handleCloseUpdateDialog = () => {
        setIsUpdateDialogOpen(false);
        setSelectedDevice(null);
    };

    const handleRevokeDevice = async (device) => {
        const deviceName =
            device.device_name ||
            device.user_agent ||
            t("settings.security.trustedDevices.unknownDevice");

        const confirmed = await confirm({
            title: t("settings.security.trustedDevices.confirm.revokeTitle"),
            message: t(
                "settings.security.trustedDevices.confirm.revokeMessage",
                { name: deviceName }
            ),
            description: t(
                "settings.security.trustedDevices.confirm.revokeDescription"
            ),
            confirmText: t(
                "settings.security.trustedDevices.actions.revoke"
            ),
            cancelText: t("common.cancel"),
            confirmColor: "error",
            icon: <DeleteOutlineIcon />,
        });

        if (!confirmed) return;

        try {
            const response = await revokeDeviceMutation.mutateAsync(device.id);

            showNotification(response.message, "success");
        } catch (error) {
            showNotification(
                error?.response?.data?.message || t("common.generalError"),
                "error"
            );
        }
    };

    const handleRevokeAllDevices = async () => {
        const confirmed = await confirm({
            title: t(
                "settings.security.trustedDevices.confirm.revokeAllTitle"
            ),
            message: t(
                "settings.security.trustedDevices.confirm.revokeAllMessage"
            ),
            description: t(
                "settings.security.trustedDevices.confirm.revokeAllDescription"
            ),
            confirmText: t(
                "settings.security.trustedDevices.actions.revokeAll"
            ),
            cancelText: t("common.cancel"),
            confirmColor: "error",
            icon: <DeleteSweepOutlinedIcon />,
        });

        if (!confirmed) return;

        try {
            const response = await revokeAllDevicesMutation.mutateAsync();

            showNotification(response.message, "success");
        } catch (error) {
            showNotification(
                error?.response?.data?.message || t("common.generalError"),
                "error"
            );
        }
    };

    return (
        <SecuritySectionCard
            title={t("settings.security.trustedDevices.title")}
            subtitle={t("settings.security.trustedDevices.subtitle")}
            icon={<DevicesIcon fontSize="small" />}
        >
            <Stack spacing={2}>
                {isLoading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 3 }}>
                        <CircularProgress size={28} />
                    </Box>
                ) : isError ? (
                    <Typography color="error" variant="body2">
                        {t("settings.security.trustedDevices.loadError")}
                    </Typography>
                ) : trustedDevices.length === 0 ? (
                    <Typography color="text.secondary" variant="body2">
                        {t("settings.security.trustedDevices.empty")}
                    </Typography>
                ) : (
                    <Stack spacing={1.5}>
                        {trustedDevices.map((device, index) => (
                            <React.Fragment key={device.id}>
                                <Stack
                                    direction="row"
                                    alignItems="flex-start"
                                    justifyContent="space-between"
                                    spacing={2}
                                >
                                    <Stack spacing={0.75} flex={1} minWidth={0}>
                                        <Typography sx={{ fontWeight: 700, overflowWrap: "anywhere" }}>
                                            {device.device_name ||
                                                device.user_agent ||
                                                t("settings.security.trustedDevices.unknownDevice")}
                                        </Typography>

                                        <Typography variant="body2" color="text.secondary">
                                            {t("settings.security.trustedDevices.added")}:{" "}
                                            {formatDate(device.created_at, locale)}
                                        </Typography>

                                        <Typography variant="body2" color="text.secondary">
                                            {t("settings.security.trustedDevices.lastUsed")}:{" "}
                                            {formatDate(device.last_used_at, locale)}
                                        </Typography>

                                        <Typography variant="body2" color="text.secondary">
                                            {t("settings.security.trustedDevices.ipAddress")}:{" "}
                                            {device.ip_address || "—"}
                                        </Typography>

                                        <Typography variant="body2" color="text.secondary">
                                            {t("settings.security.trustedDevices.expiresAt")}:{" "}
                                            {formatDate(device.expires_at, locale)}
                                        </Typography>
                                    </Stack>

                                    <Tooltip title={t("common.edit")}>
                                        <IconButton
                                            size="small"
                                            color="primary"
                                            onClick={() => handleEdit(device)}
                                            aria-label={t("common.edit")}
                                        >
                                            <EditOutlinedIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip
                                        title={t("settings.security.trustedDevices.actions.revoke")}
                                    >
                                        <span>
                                            <IconButton
                                                size="small"
                                                color="error"
                                                onClick={() => handleRevokeDevice(device)}
                                                disabled={
                                                    revokeDeviceMutation.isPending ||
                                                    revokeAllDevicesMutation.isPending
                                                }
                                                aria-label={t(
                                                    "settings.security.trustedDevices.actions.revoke"
                                                )}
                                            >
                                                <DeleteOutlineIcon fontSize="small" />
                                            </IconButton>
                                        </span>
                                    </Tooltip>
                                </Stack>

                                {index !== trustedDevices.length - 1 && <Divider />}
                            </React.Fragment>
                        ))}
                    </Stack>
                )}

                {trustedDevices.length > 0 && !isLoading && !isError && (
                    <Box display="flex" justifyContent="flex-end">
                        <Button
                            color="error"
                            variant="outlined"
                            size="small"
                            startIcon={<DeleteSweepOutlinedIcon />}
                            onClick={handleRevokeAllDevices}
                            disabled={
                                revokeDeviceMutation.isPending ||
                                revokeAllDevicesMutation.isPending
                            }
                        >
                            {t(
                                "settings.security.trustedDevices.actions.revokeAll"
                            )}
                        </Button>
                    </Box>
                )}

                <SecurityHintBox>
                    <Typography variant="body2" color="text.secondary">
                        {t("settings.security.trustedDevices.hint")}
                    </Typography>
                </SecurityHintBox>
            </Stack>

            <UpdateTrustedDeviceDialog
                open={isUpdateDialogOpen}
                device={selectedDevice}
                onClose={handleCloseUpdateDialog}
            />
        </SecuritySectionCard>
    );
};

export default TrustedDevicesSection;
