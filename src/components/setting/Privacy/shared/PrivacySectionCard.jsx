
import { Paper, Stack, Typography } from "@mui/material";

const PrivacySectionCard = ({ title, subtitle, children, right }) => {
  return (
    <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2 }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="flex-start"
        spacing={2}
      >
        <Stack spacing={0.5}>
          <Typography variant="subtitle1" fontWeight={600}>
            {title}
          </Typography>

          {subtitle && (
            <Typography variant="body2" color="text.secondary">
              {subtitle}
            </Typography>
          )}
        </Stack>

        {right}
      </Stack>

      {children}
    </Paper>
  );
};

export default PrivacySectionCard;
