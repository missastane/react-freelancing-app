
import { useTranslation } from "react-i18next";
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Divider,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import ShieldIcon from "@mui/icons-material/Shield";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import BaseDialog from "../../../common/BaseDialog";

export default function RegenerateRecoveryCodesDialog({
    open,
    onClose,
    password,
    code,
    onPasswordChange,
    onCodeChange,
    recoveryCodes = [],
    onSubmit,
    onCopy,
    isLoading = false,
    error = null,
}) {
    const { t } = useTranslation();

    const hasGeneratedCodes = recoveryCodes.length > 0;

    const handleClose = () => {
        if (isLoading) return;
        onClose();
    };

    const actions = hasGeneratedCodes ? (
        <Button
            variant="contained"
            onClick={handleClose}
        >
            {t("common.done")}
        </Button>
    ) : (
        <>
            <Button
                color="inherit"
                onClick={handleClose}
                disabled={isLoading}
            >
                {t("common.cancel")}
            </Button>

            <Button
                variant="contained"
                onClick={onSubmit}
                disabled={
                    isLoading ||
                    !password.trim() ||
                    !code.trim()
                }
                startIcon={
                    isLoading ? (
                        <CircularProgress size={18} color="inherit" />
                    ) : null
                }
            >
                {isLoading
                    ? t("settings.security.two_factor.regenerateDialog.regenerating")
                    : t("settings.security.two_factor.regenerateDialog.submit")}
            </Button>
        </>
    );

    return (
        <BaseDialog
            open={open}
            onClose={handleClose}
            title={t(
                hasGeneratedCodes
                    ? "settings.security.two_factor.regenerateDialog.resultTitle"
                    : "settings.security.two_factor.regenerateDialog.title"
            )}
            subtitle={t(
                hasGeneratedCodes
                    ? "settings.security.two_factor.regenerateDialog.resultSubtitle"
                    : "settings.security.two_factor.regenerateDialog.subtitle"
            )}
            icon={<ShieldIcon />}
            maxWidth="sm"
            showCloseButton
            closeButtonDisabled={isLoading}
            contentSx={{ pt: 2, pb: 3 }}
            actions={actions}
            actionsSx={{ px: 3, py: 2 }}
        >
            {hasGeneratedCodes ? (
                <Stack spacing={2.5}>
                    <Alert severity="warning">
                        {t(
                            "settings.security.two_factor.regenerateDialog.resultWarning"
                        )}
                    </Alert>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "1fr 1fr",
                            },
                            gap: 1.5,
                        }}
                    >
                        {recoveryCodes.map((recoveryCode, index) => (
                            <Box
                                key={`${index}-${recoveryCode}`}
                                sx={{
                                    p: 1.5,
                                    border: 1,
                                    borderColor: "divider",
                                    borderRadius: 1,
                                    textAlign: "center",
                                }}
                            >
                                <Typography
                                    component="code"
                                    fontWeight={600}
                                    letterSpacing={1}
                                >
                                    {recoveryCode}
                                </Typography>
                            </Box>
                        ))}
                    </Box>

                    <Divider />

                    <Button
                        variant="outlined"
                        startIcon={<ContentCopyIcon />}
                        onClick={() =>
                            onCopy(recoveryCodes.join("\n"))
                        }
                        fullWidth
                    >
                        {t(
                            "settings.security.two_factor.regenerateDialog.copyAll"
                        )}
                    </Button>
                </Stack>
            ) : (
                <Stack spacing={2.5}>
                    {error && (
                        <Alert severity="error">
                            {error}
                        </Alert>
                    )}

                    <TextField
                        label={t(
                            "settings.security.two_factor.regenerateDialog.password"
                        )}
                        type="password"
                        value={password}
                        onChange={(event) =>
                            onPasswordChange(event.target.value)
                        }
                        fullWidth
                        autoComplete="current-password"
                        disabled={isLoading}
                    />

                    <TextField
                        label={t(
                            "settings.security.two_factor.regenerateDialog.code"
                        )}
                        value={code}
                        onChange={(event) =>
                            onCodeChange(event.target.value.trimStart())
                        }
                        placeholder="123456"
                        fullWidth
                        autoComplete="one-time-code"
                        disabled={isLoading}
                        helperText={t(
                            "settings.security.two_factor.regenerateDialog.codeHint"
                        )}
                    />
                </Stack>
            )}
        </BaseDialog>
    );
}
