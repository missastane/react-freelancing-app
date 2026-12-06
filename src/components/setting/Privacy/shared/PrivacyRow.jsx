
import { Stack, Typography } from "@mui/material";

const PrivacyRow = ({ title, desc, action, disabled = false }) => {
  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      spacing={2}
      sx={{
        opacity: disabled ? 0.5 : 1,
        py: 1.5,
      }}
    >
      <Stack spacing={0.5} flex={1}>
        <Typography variant="body2" fontWeight={500}>
          {title}
        </Typography>

        {desc && (
          <Typography variant="caption" color="text.secondary">
            {desc}
          </Typography>
        )}
      </Stack>

      {action}
    </Stack>
  );
};

export default PrivacyRow;
