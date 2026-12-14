import { Chip } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";

export default function SeverityChip({ severity }) {
    const theme = useTheme();
    const { t } = useTranslation();

    return (
        <Chip
            size="small"
            label={t(`settings.activityLog.severities.${severity}`, {
                defaultValue: severity ?? "-",
            })}
            sx={{
                borderRadius: 2,
                border: `1px solid ${
                    theme.palette.surface?.borderTint ?? theme.palette.divider
                }`,
                backgroundColor:
                    theme.palette.surface?.soft ?? "transparent",
            }}
        />
    );
}