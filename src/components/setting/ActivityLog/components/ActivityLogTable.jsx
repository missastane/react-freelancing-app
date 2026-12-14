import { useMemo } from "react";
import { IconButton, Tooltip } from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { useTranslation } from "react-i18next";

import DataTable from "../../../common/DataTable/DataTable";
import SeverityChip from "../shared/SeverityChip";
import CategoryChip from "../shared/CategoryChip";
import { formatLocalizedDate } from "../../../../utils/date";


function translateEvent(eventKey, t) {
    if (!eventKey) return "-";

    return t(`settings.activityLog.events.${eventKey}`, {
        defaultValue: eventKey,
    });
}

export default function ActivityLogTable({
    rows = [],
    loading = false,
    page,
    rowsPerPage,
    totalRows,
    onPageChange,
    onRowsPerPageChange,
    onViewDetails,
}) {
    const { t, i18n } = useTranslation();

    const columns = useMemo(
        () => [
            {
                field: "created_at",
                headerName: t("settings.activityLog.table.time"),
                minWidth: 130,
                renderCell: (row, value) =>
                    formatLocalizedDate(value, i18n.language),
            },
            {
                field: "category",
                headerName: t("settings.activityLog.table.category"),
                minWidth: 120,
                renderCell: (row, value) => (
                    <CategoryChip category={value} />
                ),
            },
            {
                field: "severity",
                headerName: t("settings.activityLog.table.severity"),
                minWidth: 110,
                renderCell: (row, value) => (
                    <SeverityChip severity={value} />
                ),
            },
            {
                field: "event_key",
                headerName: t("settings.activityLog.table.action"),
                minWidth: 190,
                renderCell: (row, value) => translateEvent(value, t),
            },
            {
                field: "ip_address",
                headerName: t("settings.activityLog.table.ipAddress"),
                minWidth: 140,
            },
            {
                field: "details",
                headerName: t("settings.activityLog.table.details"),
                align: "center",
                width: 90,
                sortable: false,
                renderCell: (row) => (
                    <Tooltip
                        title={t("settings.activityLog.table.viewDetails")}
                    >
                        <IconButton
                            size="small"
                            onClick={() => onViewDetails?.(row)}
                            aria-label={t(
                                "settings.activityLog.table.viewDetails"
                            )}
                        >
                            <VisibilityOutlinedIcon fontSize="small" />
                        </IconButton>
                    </Tooltip>
                ),
            },
        ],
        [t, i18n.language, onViewDetails]
    );

    return (
        <DataTable
            columns={columns}
            rows={rows}
            rowKey="id"
            loading={loading}
            emptyMessage={t("settings.activityLog.table.empty")}
            pagination
            paginationMode="server"
            page={page}
            rowsPerPage={rowsPerPage}
            totalRows={totalRows}
            rowsPerPageOptions={[10, 15, 25, 50]}
            onPageChange={onPageChange}
            onRowsPerPageChange={onRowsPerPageChange}
            sortingMode="server"
        />
    );
}