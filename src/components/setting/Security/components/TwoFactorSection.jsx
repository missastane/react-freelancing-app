
import * as React from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../../../context/AuthContext";

import {
  Alert,
  Button,
  Divider,
  Stack,
  Switch,
} from "@mui/material";

import ShieldIcon from "@mui/icons-material/Shield";

import {
  useStartTwoFactorSetup,
  useConfirmTwoFactorSetup,
  useDisableTwoFactor,
  useRegenerateRecoveryCodes
} from "../../../../hooks/auth/useTwoFactor";
import { useNotification } from "../../../../hooks/useNotification";
import SecurityHintBox from "../shared/SecurityHintBox";
import SecurityRow from "../shared/SecurityRow";
import SecuritySectionCard from "../shared/SecuritySectionCard";
import TwoFactorSetupDialog from "./TwoFactorSetupDialog";
import DisableTwoFactorDialog from "./DisableTwoFactorDialog";
import RegenerateRecoveryCodesDialog from "./RegenerateRecoveryCodesDialog";
import QRCode from "qrcode";

const TwoFactorSection = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  const isEnabled = Boolean(user?.two_factor_enabled);

  const [setupOpen, setSetupOpen] = React.useState(false);
  const [step, setStep] = React.useState(1);
  const [secret, setSecret] = React.useState("");
  const [otp, setOtp] = React.useState("");
  const [recoveryCodes, setRecoveryCodes] = React.useState([]);
  const [setupError, setSetupError] = React.useState("");
  const [disableOpen, setDisableOpen] = React.useState(false);
  const [disablePassword, setDisablePassword] = React.useState("");
  const [disableCode, setDisableCode] = React.useState("");
  const [disableError, setDisableError] = React.useState("");
  const [qrCode, setQrCode] = React.useState("");
  const [regenerateOpen, setRegenerateOpen] = React.useState(false);
  const [regeneratePassword, setRegeneratePassword] = React.useState("");
  const [regenerateCode, setRegenerateCode] = React.useState("");
  const [regeneratedCodes, setRegeneratedCodes] = React.useState([]);
  const [regenerateError, setRegenerateError] = React.useState("");

  const { showNotification } = useNotification();
  const startSetupMutation = useStartTwoFactorSetup();
  const confirmSetupMutation = useConfirmTwoFactorSetup();
  const disableMutation = useDisableTwoFactor();
  const regenerateMutation = useRegenerateRecoveryCodes();

  const isLoading =
    startSetupMutation.isPending ||
    confirmSetupMutation.isPending ||
    disableMutation.isPending ||
    regenerateMutation.isPending;

  const open2FASetup = () => {
    setStep(1);
    setSecret("");
    setOtp("");
    setRecoveryCodes([]);
    setQrCode("");
    setSetupError("");

    startSetupMutation.mutate(undefined, {
      onSuccess: async (response) => {
        const { secret, otpauth_url } = response.data;

        setSecret(secret);

        try {
          const qrDataUrl = await QRCode.toDataURL(otpauth_url, {
            width: 220,
            margin: 2,
            errorCorrectionLevel: "M",
          });

          setQrCode(qrDataUrl);
          setSetupOpen(true);
        } catch {
          setSetupError(
            t("settings.security.two_factor.setup.qrError")
          );
        }
      },
      onError: (error) => {
        setSetupError(
          error.response?.data?.message ||
          t("settings.security.two_factor.setup.startError")
        );
      },
    });
  };

  const close2FASetup = () => {
    if (isLoading) return;

    setSetupOpen(false);
    setStep(1);
    setSecret("");
    setOtp("");
    setRecoveryCodes([]);
    setSetupError("");
    setQrCode("");

    startSetupMutation.reset();
    confirmSetupMutation.reset();
  };

  const openDisableDialog = () => {
    setDisablePassword("");
    setDisableCode("");
    setDisableError("");
    setDisableOpen(true);
  };

  const closeDisableDialog = () => {
    if (disableMutation.isPending) return;

    setDisableOpen(false);
    setDisablePassword("");
    setDisableCode("");
    setDisableError("");
    disableMutation.reset();
  };

  const handleDisable = () => {
    setDisableError("");

    disableMutation.mutate(
      {
        password: disablePassword,
        code: disableCode,
      },
      {
        onSuccess: (response) => {
          setDisableOpen(false);
          setDisablePassword("");
          setDisableCode("");
          setDisableError("");
          disableMutation.reset();

          showNotification(response.message, "success");
        },
        onError: (error) => {
          setDisableError(
            error.response?.data?.message ||
            t("settings.security.two_factor.disableError")
          );
          showNotification(
            error?.response?.data?.message || t("common.generalError"),
            "error"
          );
        },
      }
    );
  };

  const handleCopy = async (value) => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
    } catch (error) {
      console.error("Failed to copy text:", error);
    }
  };

  const handleNext = () => {
    setStep(2);
    setSetupError("");
  };

  const handleBack = () => {
    setStep((current) => Math.max(1, current - 1));
    setSetupError("");
  };

  const handleConfirm = () => {
    setSetupError("");

    confirmSetupMutation.mutate(
      { code: otp },
      {
        onSuccess: (response) => {
          setRecoveryCodes(response.data.recovery_codes || []);
          setStep(3);
          setOtp("");

          showNotification(response.message, "success");
        },
        onError: (error) => {
          setSetupError(
            error.response?.data?.message ||
            t("settings.security.two_factor.setup.confirmError")
          );
          showNotification(
            error?.response?.data?.message || t("common.generalError"),
            "error"
          );
        },
      }
    );
  };

  const handleFinish = () => {
    close2FASetup();
  };

  const openRegenerateDialog = () => {
    setRegeneratePassword("");
    setRegenerateCode("");
    setRegeneratedCodes([]);
    setRegenerateError("");
    setRegenerateOpen(true);
  };

  const closeRegenerateDialog = () => {
    if (regenerateMutation.isPending) return;

    setRegenerateOpen(false);
    setRegeneratePassword("");
    setRegenerateCode("");
    setRegeneratedCodes([]);
    setRegenerateError("");

    regenerateMutation.reset();
  };

  const handleRegenerate = () => {
    setRegenerateError("");

    regenerateMutation.mutate(
      {
        password: regeneratePassword,
        code: regenerateCode,
      },
      {
        onSuccess: (response) => {
          setRegeneratedCodes(
            response.data?.recovery_codes || []
          );

          setRegeneratePassword("");
          setRegenerateCode("");

          showNotification(response.message, "success");
        },
        onError: (error) => {
          const message =
            error.response?.data?.message ||
            t("settings.security.two_factor.regenerateError");

          setRegenerateError(message);

          showNotification(
            message || t("common.generalError"),
            "error"
          );
        },
      }
    );
  };

  return (
    <>
      <SecuritySectionCard
        title={t("settings.security.two_factor.title")}
        subtitle={t("settings.security.two_factor.subtitle")}
        icon={<ShieldIcon fontSize="small" />}
        right={
          <Switch
            checked={isEnabled}
            onChange={(event) => {
              if (event.target.checked) {
                open2FASetup();
              }
            }}
            disabled={isEnabled || isLoading}
            inputProps={{
              "aria-label": t(
                "settings.security.two_factor.title"
              ),
            }}
          />
        }
      >
        <Stack spacing={1}>
          {setupError && !setupOpen && (
            <Alert severity="error">
              {setupError}
            </Alert>
          )}

          <SecurityRow
            title={
              isEnabled
                ? t("settings.security.two_factor.enabled")
                : t("settings.security.two_factor.disabled")
            }
            desc={
              isEnabled
                ? t(
                  "settings.security.two_factor.enabledDescription"
                )
                : t(
                  "settings.security.two_factor.disabledDescription"
                )
            }
            action={
              isEnabled ? (
                <Button
                  variant="outlined"
                  color="error"
                  onClick={openDisableDialog}
                  disabled={isLoading}
                >
                  {t("settings.security.two_factor.disable")}
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={open2FASetup}
                  disabled={isLoading}
                >
                  {t("settings.security.two_factor.enable")}
                </Button>
              )
            }
          />

          {isEnabled && (
            <>
              <Divider />

              <SecurityHintBox>
                {t(
                  "settings.security.two_factor.recoveryCodesHint"
                )}
              </SecurityHintBox>

              <Divider />

              <SecurityRow
                title={t(
                  "settings.security.two_factor.regenerateDialog.title"
                )}
                desc={t(
                  "settings.security.two_factor.regenerateDescription"
                )}
                action={
                  <Button
                    variant="outlined"
                    onClick={openRegenerateDialog}
                    disabled={isLoading}
                  >
                    {t(
                      "settings.security.two_factor.regenerateDialog.submit"
                    )}
                  </Button>
                }
              />
            </>
          )}
        </Stack>
      </SecuritySectionCard>

      <TwoFactorSetupDialog
        open={setupOpen}
        onClose={close2FASetup}
        step={step}
        secret={secret}
        qrCode={qrCode}
        otp={otp}
        recoveryCodes={recoveryCodes}
        onOtpChange={setOtp}
        onNext={handleNext}
        onBack={handleBack}
        onConfirm={handleConfirm}
        onFinish={handleFinish}
        onCopy={handleCopy}
        isLoading={isLoading}
        error={setupError}
      />

      <DisableTwoFactorDialog
        open={disableOpen}
        onClose={closeDisableDialog}
        password={disablePassword}
        code={disableCode}
        onPasswordChange={setDisablePassword}
        onCodeChange={setDisableCode}
        onSubmit={handleDisable}
        isLoading={disableMutation.isPending}
        error={disableError}
      />

      <RegenerateRecoveryCodesDialog
        open={regenerateOpen}
        onClose={closeRegenerateDialog}
        password={regeneratePassword}
        code={regenerateCode}
        onPasswordChange={setRegeneratePassword}
        onCodeChange={setRegenerateCode}
        recoveryCodes={regeneratedCodes}
        onSubmit={handleRegenerate}
        onCopy={handleCopy}
        isLoading={regenerateMutation.isPending}
        error={regenerateError}
      />
    </>
  );
};

export default TwoFactorSection;
