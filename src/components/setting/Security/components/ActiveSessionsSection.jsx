
import * as React from "react";
import { useTranslation } from "react-i18next";

import SecurityHintBox from "../shared/SecurityHintBox";
import SecuritySectionCard from "../shared/SecuritySectionCard";

import {
    Alert,
    Box,
    Button,
    Chip,
    CircularProgress,
    IconButton,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
    Tooltip,
    Typography,
    useMediaQuery,
} from "@mui/material";

import { useTheme } from "@mui/material/styles";

import DevicesIcon from "@mui/icons-material/Devices";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";

import { useAuthSessions, useRevokeAuthSession, useRevokeOtherAuthSessions } from "../../../../hooks/auth/useAuthSessions";
import { useConfirmDialog } from "../../../../hooks/useConfirmDialog";
import { useNotification } from "../../../../hooks/useNotification";

const ActiveSessionsSection = () => {
    const { t, i18n } = useTranslation();
    const theme = useTheme();
    const isMdUp = useMediaQuery(theme.breakpoints.up("md"));

    const { confirm } = useConfirmDialog();
    const { showNotification } = useNotification();

    const [page, setPage] = React.useState(0);
    const [perPage, setPerPage] = React.useState(10);

    const {
        data: sessionsResponse,
        isLoading,
        isError,
        error,
        refetch,
    } = useAuthSessions({
        page: page + 1,
        perPage,
    });

    const revokeSessionMutation = useRevokeAuthSession();
    const revokeOthersMutation = useRevokeOtherAuthSessions();

    const sessions = sessionsResponse?.data ?? [];
    console.log(sessionsResponse)
    const total = sessionsResponse?.meta?.total ?? 0;

    const formatDate = (date) => {
        if (!date) return "—";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return "—";

        return new Intl.DateTimeFormat(i18n.language, {
            dateStyle: "medium",
            timeStyle: "short",
        }).format(parsedDate);
    };

    const handleCopyIp = async (ip) => {
        if (!ip) return;

        try {
            await navigator.clipboard.writeText(ip);
            showNotification(t("settings.security.sessions.copySuccess"), "success");
        } catch {
            showNotification(t("settings.security.sessions.copyError"), "error");
        }
    };

    const handleRevokeSession = async (session) => {
        const confirmed = await confirm({
            title: t("settings.security.sessions.confirmSignOutTitle"),
            message: t("settings.security.sessions.confirmSignOutMessage"),
            description: session.user_agent || t("settings.security.sessions.unknownDevice"),
            confirmText: t("settings.security.sessions.signOut"),
            cancelText: t("common.cancel"),
            confirmColor: "error",
            icon: <DevicesIcon />,
        });

        if (!confirmed) return;

        try {
            const response = await revokeSessionMutation.mutateAsync(session.id);

            showNotification(response.message, "success");
        } catch (error) {
            showNotification(
                error?.response?.data?.message ||
                    t("settings.security.sessions.signOutError"),
                "error"
            );
        }
    };

    const handleRevokeOthers = async () => {
        const confirmed = await confirm({
            title: t("settings.security.sessions.confirmSignOutOthersTitle"),
            message: t("settings.security.sessions.confirmSignOutOthersMessage"),
            confirmText: t("settings.security.sessions.signOutAll"),
            cancelText: t("common.cancel"),
            confirmColor: "error",
            icon: <DevicesIcon />,
        });

        if (!confirmed) return;

        try {
            const response = await revokeOthersMutation.mutateAsync();

            showNotification(response.message, "success");
            setPage(0);
        } catch (error) {
            showNotification(
                error?.response?.data?.message ||
                    t("settings.security.sessions.signOutOthersError"),
                "error"
            );
        }
    };

    const handleChangePage = (_, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setPerPage(Number(event.target.value));
        setPage(0);
    };

    return (
        <SecuritySectionCard
            title={t("settings.security.sessions.title")}
            subtitle={t("settings.security.sessions.subtitle")}
            icon={<DevicesIcon fontSize="small" />}
            right={
                <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "center", flexWrap: "wrap" }}
                >
                    <Chip
                        size="small"
                        label={t("settings.security.sessions.sessionCount", {
                            count: total,
                        })}
                    />

                    <Button
                        variant="outlined"
                        color="warning"
                        onClick={handleRevokeOthers}
                        disabled={
                            total <= 1 ||
                            revokeOthersMutation.isPending ||
                            isLoading
                        }
                    >
                        {t("settings.security.sessions.signOutAll")}
                    </Button>
                </Stack>
            }
        >
            <SecurityHintBox>
                <Typography variant="body2" color="text.secondary">
                    {t("settings.security.sessions.securityHint")}
                </Typography>
            </SecurityHintBox>

            <Box sx={{ height: 12 }} />

            {isError ? (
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
                    {error?.response?.data?.message ||
                        t("common.generalError")}
                </Alert>
            ) : (
                <Paper
                    variant="outlined"
                    sx={{
                        borderColor: theme.palette.surface?.border ?? "divider",
                        borderRadius: 3,
                        backgroundImage: "none",
                        overflow: "hidden",
                    }}
                >
                    <TableContainer>
                        <Table size={isMdUp ? "medium" : "small"}>
                            <TableHead>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 900 }}>
                                        {t("settings.security.sessions.device")}
                                    </TableCell>

                                    <TableCell sx={{ fontWeight: 900 }}>
                                        {t("settings.security.sessions.lastActive")}
                                    </TableCell>

                                    <TableCell sx={{ fontWeight: 900 }}>
                                        {t("settings.security.sessions.ipAddress")}
                                    </TableCell>

                                    <TableCell align="right" sx={{ fontWeight: 900 }}>
                                        {t("settings.security.sessions.action")}
                                    </TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {isLoading ? (
                                    <TableRow>
                                        <TableCell colSpan={4} align="center">
                                            <CircularProgress size={26} />
                                        </TableCell>
                                    </TableRow>
                                ) : sessions.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={4} align="center">
                                            <Typography
                                                color="text.secondary"
                                                sx={{ py: 3 }}
                                            >
                                                {t("settings.security.sessions.empty")}
                                            </Typography>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    sessions.map((session) => (
                                        <TableRow key={session.id} hover>
                                            <TableCell sx={{ minWidth: 200 }}>
                                                <Stack
                                                    direction="row"
                                                    spacing={1}
                                                    sx={{
                                                        alignItems: "center",
                                                        flexWrap: "wrap",
                                                    }}
                                                >
                                                    <Typography
                                                        sx={{
                                                            fontWeight: 700,
                                                            overflowWrap: "anywhere",
                                                        }}
                                                    >
                                                        {session.user_agent ||
                                                            t("settings.security.sessions.unknownDevice")}
                                                    </Typography>

                                                    {session.is_current && (
                                                        <Chip
                                                            size="small"
                                                            color="success"
                                                            label={t(
                                                                "settings.security.sessions.currentDevice"
                                                            )}
                                                        />
                                                    )}
                                                </Stack>

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    {t("settings.security.sessions.createdAt")}:{" "}
                                                    {formatDate(session.created_at)}
                                                </Typography>
                                            </TableCell>

                                            <TableCell sx={{ whiteSpace: "nowrap" }}>
                                                {formatDate(
                                                    session.last_used_at ||
                                                        session.created_at
                                                )}
                                            </TableCell>

                                            <TableCell sx={{ whiteSpace: "nowrap" }}>
                                                <Stack
                                                    direction="row"
                                                    spacing={0.5}
                                                    sx={{ alignItems: "center" }}
                                                >
                                                    <Typography variant="body2">
                                                        {session.ip_address || "—"}
                                                    </Typography>

                                                    {session.ip_address && (
                                                        <Tooltip
                                                            title={t(
                                                                "settings.security.sessions.copyIp"
                                                            )}
                                                        >
                                                            <IconButton
                                                                size="small"
                                                                onClick={() =>
                                                                    handleCopyIp(
                                                                        session.ip_address
                                                                    )
                                                                }
                                                            >
                                                                <ContentCopyIcon fontSize="inherit" />
                                                            </IconButton>
                                                        </Tooltip>
                                                    )}
                                                </Stack>
                                            </TableCell>

                                            <TableCell align="right">
                                                {session.is_current ? (
                                                    <Button
                                                        size="small"
                                                        variant="text"
                                                        disabled
                                                    >
                                                        {t("settings.security.sessions.active")}
                                                    </Button>
                                                ) : (
                                                    <Button
                                                        size="small"
                                                        variant="outlined"
                                                        color="error"
                                                        onClick={() =>
                                                            handleRevokeSession(session)
                                                        }
                                                        disabled={
                                                            revokeSessionMutation.isPending
                                                        }
                                                    >
                                                        {t("settings.security.sessions.signOut")}
                                                    </Button>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    <TablePagination
                        component="div"
                        count={total}
                        page={page}
                        onPageChange={handleChangePage}
                        rowsPerPage={perPage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                        rowsPerPageOptions={[5, 10, 15, 25, 50]}
                        labelRowsPerPage={t(
                            "settings.security.sessions.paginationLabel"
                        )}
                        disabled={isLoading}
                    />
                </Paper>
            )}
        </SecuritySectionCard>
    );
};

export default ActiveSessionsSection;
