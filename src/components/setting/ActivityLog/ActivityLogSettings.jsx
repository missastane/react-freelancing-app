import { useState } from "react";
import { Box, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";

import SettingsSectionHeader from "../shared/SettingsSectionHeader";

import SurfaceBox from "./shared/SurfaceBox";
import ActivityLogFilters from "./components/ActivityLogFilters";
import ActivityLogTable from "./components/ActivityLogTable";
import ActivityLogDetailsDialog from "./components/ActivityLogDetailsDialog";

import { useActivityLogs } from "../../../hooks/profile/useActivityLogs";

export default function ActivityLogSettings() {
    const { t } = useTranslation();

    const [category, setCategory] = useState("all");
    const [severity, setSeverity] = useState("all");

    const [page, setPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(15);

    const [selectedActivity, setSelectedActivity] = useState(null);

    const params = {
        page,
        per_page: rowsPerPage,
        ...(category !== "all" && { category }),
        ...(severity !== "all" && { severity }),
    };

    const {
        data,
        isLoading,
        isFetching,
        isError,
        error,
    } = useActivityLogs(params);

    const activities = data?.data ?? [];
    const pagination = data?.meta ?? {};

    const handleCategoryChange = (value) => {
        setCategory(value);
        setPage(1);
    };

    const handleSeverityChange = (value) => {
        setSeverity(value);
        setPage(1);
    };

    const handleResetFilters = () => {
        setCategory("all");
        setSeverity("all");
        setPage(1);
    };

    const handleRowsPerPageChange = (value) => {
        setRowsPerPage(value);
        setPage(1);
    };

    const handleViewDetails = (activity) => {
        setSelectedActivity(activity);
    };

    const handleCloseDetails = () => {
        setSelectedActivity(null);
    };

    return (
        <Stack spacing={3}>
            <SettingsSectionHeader
                title={t("settings.activityLog.title")}
                subtitle={t("settings.activityLog.subtitle")}
            />

            <ActivityLogFilters
                category={category}
                severity={severity}
                onCategoryChange={handleCategoryChange}
                onSeverityChange={handleSeverityChange}
                onReset={handleResetFilters}
            />

            <SurfaceBox sx={{ p: 0, overflow: "hidden" }}>
                <Box sx={{ width: "100%" }}>
                    <ActivityLogTable
                        rows={activities}
                        loading={isLoading}
                        page={pagination.current_page ?? page}
                        rowsPerPage={pagination.per_page ?? rowsPerPage}
                        totalRows={pagination.total ?? 0}
                        onPageChange={setPage}
                        onRowsPerPageChange={handleRowsPerPageChange}
                        onViewDetails={handleViewDetails}
                    />
                </Box>
            </SurfaceBox>

            <ActivityLogDetailsDialog
                open={Boolean(selectedActivity)}
                onClose={handleCloseDetails}
                activity={selectedActivity}
            />
        </Stack>
    );
}