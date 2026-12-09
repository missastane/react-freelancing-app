import { Box, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";

export default function ConnectedAccountNotice() {
    const theme = useTheme();
    const { t } = useTranslation();

    return (
        <Box
            sx={{
                borderRadius: 2,
                border: `1px solid ${
                    theme.palette.surface?.borderTint ?? theme.palette.divider
                }`,
                backgroundColor: theme.palette.surface?.soft ?? "transparent",
                p: 1.25,
            }}
        >
            <Typography variant="body2" color="text.secondary">
                {t("settings.connectedAccounts.notice")}
            </Typography>
        </Box>
    );
}