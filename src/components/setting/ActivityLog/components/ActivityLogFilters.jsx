import {
    Box,
    Button,
    Divider,
    MenuItem,
    Paper,
    Select,
    Stack,
} from "@mui/material";

import { useTranslation } from "react-i18next";

export default function ActivityLogFilters({
    category,
    severity,
    onCategoryChange,
    onSeverityChange,
    onReset,
}) {
    const { t } = useTranslation();

    const categoryOptions = [
        { value: "all", label: t("settings.activityLog.filters.allCategories") },
        { value: "security", label: t("settings.activityLog.categories.security") },
        { value: "profile", label: t("settings.activityLog.categories.profile") },
        { value: "projects", label: t("settings.activityLog.categories.projects") },
        { value: "proposals", label: t("settings.activityLog.categories.proposals") },
        { value: "contracts", label: t("settings.activityLog.categories.contracts") },
        { value: "payments", label: t("settings.activityLog.categories.payments") },
        { value: "messages", label: t("settings.activityLog.categories.messages") },
        { value: "system", label: t("settings.activityLog.categories.system") },
    ];

    const severityOptions = [
        { value: "all", label: t("settings.activityLog.filters.allSeverities") },
        { value: "info", label: t("settings.activityLog.severities.info") },
        { value: "warning", label: t("settings.activityLog.severities.warning") },
        { value: "critical", label: t("settings.activityLog.severities.critical") },
    ];

    return (
        <Paper
            variant="outlined"
            sx={{ borderRadius: 3, backgroundImage: "none" }}
        >
            <Box sx={{ p: { xs: 2, md: 2.5 } }}>
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.25}
                    sx={{
                        alignItems: { sm: "center" },
                        justifyContent: "space-between",
                    }}
                >
                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={1}
                        sx={{ flex: 1 }}
                    >
                        <Select
                            size="small"
                            fullWidth
                            value={category}
                            onChange={(e) => onCategoryChange(e.target.value)}
                        >
                            {categoryOptions.map((option) => (
                                <MenuItem key={option.value} value={option.value}>
                                    {option.label}
                                </MenuItem>
                            ))}
                        </Select>

                        <Select
                            size="small"
                            fullWidth
                            value={severity}
                            onChange={(e) => onSeverityChange(e.target.value)}
                        >
                            {severityOptions.map((option) => (
                                <MenuItem key={option.value} value={option.value}>
                                    {option.label}
                                </MenuItem>
                            ))}
                        </Select>
                    </Stack>

                    <Button
                        variant="outlined"
                        onClick={onReset}
                        sx={{ flexShrink: 0 }}
                    >
                        {t("settings.activityLog.filters.reset")}
                    </Button>
                </Stack>
            </Box>

            <Divider />
        </Paper>
    );
}