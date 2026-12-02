
import {
  Box,
  Divider,
  Paper,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";

export default function NotificationSectionCard({
  title,
  subtitle,
  children,
  right,
  up,
}) {
  const theme = useTheme();

  return (
    <Paper
      variant="outlined"
      sx={{
        borderColor: theme.palette.surface?.border ?? "divider",
        borderRadius: 3,
        backgroundImage: "none",
        overflow: "hidden",
      }}
    >
      <Box sx={{ p: { xs: 2, md: 2.5 } }}>
        <Stack
          direction="row"
          spacing={2}
          alignItems="flex-start"
          justifyContent="space-between"
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontWeight: 800 }}>{title}</Typography>

            {subtitle ? (
              <Typography variant="body2" color="text.secondary">
                {subtitle}
              </Typography>
            ) : null}
          </Box>

          {up ? (
            <Box sx={{ flexShrink: 0 }}>
              {up}
            </Box>
          ) : null}
        </Stack>

        {right ? (
          <Box sx={{ mt: 1 }}>
            {right}
          </Box>
        ) : null}
      </Box>

      <Divider />

      <Box sx={{ p: { xs: 2, md: 2.5 } }}>{children}</Box>
    </Paper>
  );
}
