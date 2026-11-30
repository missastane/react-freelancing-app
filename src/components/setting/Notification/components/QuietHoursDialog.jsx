import { useEffect } from "react";

import {
  Alert,
  Button,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";

import { quietHoursSchema } from "../../../../schemas/profile/quiet-hours.schema";

import BaseDialog from "../../../common/BaseDialog";

const defaultValues = {
  start: "22:00",
  end: "08:00",
};

export default function QuietHoursDialog({
  open,
  onClose,
  onSave,
  initialValues,
  isPending = false,
}) {
  const { t } = useTranslation();

  const form = useForm({
    resolver: zodResolver(quietHoursSchema(t)),
    defaultValues,
  });

  useEffect(() => {
    if (open) {
      form.reset({
        start: initialValues?.start ?? defaultValues.start,
        end: initialValues?.end ?? defaultValues.end,
      });
    }
  }, [open, initialValues?.start, initialValues?.end]);

  const handleClose = () => {
    if (isPending) return;

    form.reset(defaultValues);
    onClose();
  };

  const handleSubmit = async (values) => {
    const timezone =
      Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";

    await onSave({
      quiet_hours_start: values.start,
      quiet_hours_end: values.end,
      timezone,
    });
  };

  return (
    <BaseDialog
      open={open}
      onClose={handleClose}
      title={t("settings.notifications.quietHours.dialog.title")}
      subtitle={t("settings.notifications.quietHours.dialog.subtitle")}
      maxWidth="sm"
      showCloseButton
      closeButtonDisabled={isPending}
      contentSx={{
        pt: 2,
        pb: 3,
      }}
      actions={
        <>
          <Button
            onClick={handleClose}
            color="inherit"
            disabled={isPending}
          >
            {t("common.cancel")}
          </Button>

          <Button
            type="submit"
            form="quiet-hours-form"
            variant="contained"
            disabled={isPending}
            startIcon={
              isPending ? (
                <CircularProgress size={18} color="inherit" />
              ) : null
            }
          >
            {isPending
              ? t("common.saving")
              : t("common.saveChanges")}
          </Button>
        </>
      }
      actionsSx={{
        px: 3,
        py: 2,
      }}
    >
      <Stack
        component="form"
        id="quiet-hours-form"
        onSubmit={form.handleSubmit(handleSubmit)}
        spacing={2.5}
      >
        <Alert severity="info">
          {t("settings.notifications.quietHours.dialog.info")}
        </Alert>

        <Typography variant="body2" color="text.secondary">
          {t("settings.notifications.quietHours.dialog.description")}
        </Typography>

        <TextField
          label={t("settings.notifications.quietHours.dialog.fields.start")}
          type="time"
          fullWidth
          {...form.register("start")}
          error={!!form.formState.errors.start}
          helperText={form.formState.errors.start?.message}
          slotProps={{
            inputLabel: {
              shrink: true,
            },
            htmlInput: {
              step: 60,
            },
          }}
        />

        <TextField
          label={t("settings.notifications.quietHours.dialog.fields.end")}
          type="time"
          fullWidth
          {...form.register("end")}
          error={!!form.formState.errors.end}
          helperText={form.formState.errors.end?.message}
          slotProps={{
            inputLabel: {
              shrink: true,
            },
            htmlInput: {
              step: 60,
            },
          }}
        />
      </Stack>
    </BaseDialog>
  );
}