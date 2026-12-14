
import {
    Box,
    Divider,
    Stack,
    Typography,
} from "@mui/material";

import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

import BaseDialog from "../../../common/BaseDialog";
import SeverityChip from "../shared/SeverityChip";
import CategoryChip from "../shared/CategoryChip";

import { useTranslation } from "react-i18next";
import { formatLocalizedDate } from "../../../../utils/date";

function DetailItem({ label, value }) {
    return (
        <Box sx={{ minWidth: 0 }}>
            <Typography
                variant="caption"
                color="text.secondary"
                display="block"
                mb={0.5}
            >
                {label}
            </Typography>

            <Typography
                variant="body2"
                sx={{
                    overflowWrap: "anywhere",
                    whiteSpace: "pre-wrap",
                }}
            >
                {value ?? "-"}
            </Typography>
        </Box>
    );
}

function translateEvent(eventKey, t) {
    if (!eventKey) return "-";

    return t(`settings.activityLog.events.${eventKey}`, {
        defaultValue: eventKey,
    });
}

function translateRole(role, t) {
    if (!role) return "-";

    return t(`settings.activityLog.roles.${role}`, {
        defaultValue: role,
    });
}

function translateMetadataValue(key, value, t) {
    if (value === null || value === undefined) {
        return "-";
    }

    if (typeof value === "boolean") {
        return t(`settings.activityLog.metadata.values.${value}`, {
            defaultValue: value ? "Yes" : "No",
        });
    }

    if (key === "role") {
        return t(`settings.activityLog.roles.${value}`, {
            defaultValue: value,
        });
    }

    const translatedValue = t(
        `settings.activityLog.metadata.values.${value}`,
        {
            defaultValue: value,
        }
    );

    return translatedValue;
}

export default function ActivityLogDetailsDialog({
    open,
    onClose,
    activity,
}) {
    const { t, i18n } = useTranslation();

    if (!activity) return null;

    const metadata = activity.metadata ?? {};

    const formattedDate = formatLocalizedDate(
        activity.created_at,
        i18n.language
    );

    return (
        <BaseDialog
            open={open}
            onClose={onClose}
            title={t("settings.activityLog.details.title")}
            subtitle={t("settings.activityLog.details.subtitle")}
            icon={<InfoOutlinedIcon />}
            maxWidth="md"
            showCloseButton
            contentSx={{ py: 2.5 }}
        >
            <Stack spacing={2.5}>
                <Stack
                    direction="row"
                    spacing={1}
                    flexWrap="wrap"
                    useFlexGap
                >
                    <CategoryChip category={activity.category} />
                    <SeverityChip severity={activity.severity} />
                </Stack>

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "repeat(2, minmax(0, 1fr))",
                        },
                        gap: 2.5,
                    }}
                >
                    <DetailItem
                        label={t("settings.activityLog.details.event")}
                        value={translateEvent(activity.event_key, t)}
                    />

                    <DetailItem
                        label={t("settings.activityLog.details.role")}
                        value={translateRole(activity.context_role, t)}
                    />

                    <DetailItem
                        label={t("settings.activityLog.details.ipAddress")}
                        value={activity.ip_address}
                    />

                    <DetailItem
                        label={t("settings.activityLog.details.userAgent")}
                        value={activity.user_agent}
                    />

                    <DetailItem
                        label={t("settings.activityLog.details.createdAt")}
                        value={formattedDate}
                    />
                </Box>

                <Divider />

                <Box>
                    <Typography
                        variant="subtitle2"
                        fontWeight={700}
                        mb={1.5}
                    >
                        {t("settings.activityLog.details.metadata")}
                    </Typography>

                    {Object.keys(metadata).length > 0 ? (
                        <Box
                            sx={{
                                p: 2,
                                borderRadius: 2,
                                bgcolor: "action.hover",
                                overflowX: "auto",
                            }}
                        >
                            <Box
                                component="pre"
                                sx={{
                                    m: 0,
                                    fontSize: 12,
                                    fontFamily: "monospace",
                                    whiteSpace: "pre-wrap",
                                    overflowWrap: "anywhere",
                                }}
                            >
                                <Stack spacing={1.5}>
                                    {Object.entries(metadata).map(([key, value]) => (
                                        <Box
                                            key={key}
                                            sx={{
                                                display: "grid",
                                                gridTemplateColumns: {
                                                    xs: "1fr",
                                                    sm: "minmax(140px, 0.7fr) minmax(0, 1.3fr)",
                                                },
                                                gap: 1,
                                            }}
                                        >
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                fontWeight={600}
                                            >
                                                {t(`settings.activityLog.metadata.fields.${key}`, {
                                                    defaultValue: key,
                                                })}
                                            </Typography>

                                            <Typography
                                                variant="body2"
                                                sx={{ overflowWrap: "anywhere" }}
                                            >
                                                {translateMetadataValue(key, value, t)}
                                            </Typography>
                                        </Box>
                                    ))}
                                </Stack>
                            </Box>
                        </Box>
                    ) : (
                        <Typography
                            variant="body2"
                            color="text.secondary"
                        >
                            {t("settings.activityLog.details.noMetadata")}
                        </Typography>
                    )}
                </Box>
            </Stack>
        </BaseDialog>
    );
}
