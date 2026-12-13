
import {
    Box,
    Button,
    Chip,
    Stack,
    Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";

import SurfaceCard from "../shared/SurfaceCard";
import ProviderIcon from "../shared/ProviderIcon";

export default function ConnectedAccountCard({
    provider,
    description,
    connected,
    email,
    recommended,
    dangerHint,
    onConnect,
    onDisconnect,
    isConnecting = false,
    isDisconnecting = false,
}) {
    const theme = useTheme();
    const { t } = useTranslation();

    return (
        <SurfaceCard>
            <Box sx={{ p: { xs: 2, md: 2.5 } }}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                    <ProviderIcon name={provider} />

                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Stack
                            direction={{ xs: "column", sm: "row" }}
                            spacing={1}
                            alignItems={{ sm: "center" }}
                            justifyContent="space-between"
                        >
                            <Box sx={{ minWidth: 0 }}>
                                <Stack
                                    direction="row"
                                    spacing={1}
                                    alignItems="center"
                                    flexWrap="wrap"
                                >
                                    <Typography sx={{ fontWeight: 900 }}>
                                        {provider}
                                    </Typography>

                                    <Chip
                                        size="small"
                                        label={
                                            connected
                                                ? t("settings.connectedAccounts.connected")
                                                : t("settings.connectedAccounts.notConnected")
                                        }
                                    />

                                    {recommended && (
                                        <Chip
                                            size="small"
                                            label={t("settings.connectedAccounts.recommended")}
                                        />
                                    )}
                                </Stack>

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ mt: 0.25 }}
                                >
                                    {description}
                                </Typography>

                                {connected && email && (
                                    <Typography
                                        variant="body2"
                                        sx={{ mt: 0.75 }}
                                    >
                                        <Box
                                            component="span"
                                            sx={{ opacity: 0.75 }}
                                        >
                                            {t("settings.connectedAccounts.signedInAs")}{" "}
                                        </Box>
                                        <Box component="strong">{email}</Box>
                                    </Typography>
                                )}

                                {dangerHint && (
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{ mt: 0.75 }}
                                    >
                                        {dangerHint}
                                    </Typography>
                                )}
                            </Box>

                            <Box sx={{ flexShrink: 0 }}>
                                {connected ? (
                                    <Button
                                        color="error"
                                        variant="outlined"
                                        onClick={onDisconnect}
                                        disabled={isDisconnecting}
                                    >
                                        {t("settings.connectedAccounts.disconnect")}
                                    </Button>
                                ) : (
                                    <Button
                                        variant="contained"
                                        onClick={onConnect}
                                        disabled={isConnecting}
                                    >
                                        {isConnecting
                                            ? t("common.loading")
                                            : t("settings.connectedAccounts.connect")}
                                    </Button>
                                )}
                            </Box>
                        </Stack>
                    </Box>
                </Stack>
            </Box>
        </SurfaceCard>
    );
}
