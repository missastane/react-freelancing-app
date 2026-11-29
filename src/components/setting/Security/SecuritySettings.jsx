
import * as React from "react";
import {
  Box,
  Stack,
} from "@mui/material";

import TwoFactorSection from "./components/TwoFactorSection";
import PasswordSection from "./components/PasswordSection";
import ChangePasswordDialog from "./components/ChangePasswordDialog";
import LoginAlertsSection from "./components/LoginAlertsSection";
import ActiveSessionsSection from "./components/ActiveSessionsSection";
import TrustedDevicesSection from "./components/TrustedDevicesSection";
import SecuritySectionHeader from "./components/SecuritySectionHeader";

export default function SecuritySettings() {
  const [changePasswordOpen, setChangePasswordOpen] = React.useState(false);

  return (
    <Box>
      <SecuritySectionHeader />

      <Stack spacing={2}>
        <TwoFactorSection />

        <PasswordSection
          onChangePassword={() => setChangePasswordOpen(true)}
        />

        <LoginAlertsSection />

        <ActiveSessionsSection />

        <TrustedDevicesSection />
      </Stack>

      <ChangePasswordDialog
        open={changePasswordOpen}
        onClose={() => setChangePasswordOpen(false)}
      />
    </Box>
  );
}
