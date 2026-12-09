import { Paper } from "@mui/material";
import { useTheme } from "@mui/material/styles";

export default function SurfaceCard({ children, sx = {} }) {
    const theme = useTheme();

    return (
        <Paper
            variant="outlined"
            sx={{
                borderColor: theme.palette.surface?.border ?? "divider",
                borderRadius: 3,
                backgroundImage: "none",
                ...sx,
            }}
        >
            {children}
        </Paper>
    );
}