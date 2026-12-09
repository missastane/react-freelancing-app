import { Box } from "@mui/material";
import { useTheme } from "@mui/material/styles";

export default function ProviderIcon({ name }) {
    const theme = useTheme();
    const letter = (name || "?").trim().slice(0, 1).toUpperCase();

    return (
        <Box
            sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                display: "grid",
                placeItems: "center",
                fontWeight: 900,
                border: `1px solid ${
                    theme.palette.surface?.borderTint ?? theme.palette.divider
                }`,
                backgroundColor: theme.palette.surface?.soft ?? "transparent",
                userSelect: "none",
                flexShrink: 0,
            }}
        >
            {letter}
        </Box>
    );
}