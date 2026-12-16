
import React from "react";
import { Stack, Chip } from "@mui/material";

import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded";
import FactCheckRoundedIcon from "@mui/icons-material/FactCheckRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";

export default function QuickSummary({ data }) {
    return (
        <Stack direction="row" spacing={1} flexWrap="wrap">
            <Chip
                size="small"
                icon={<AssignmentRoundedIcon />}
                label={`Jobs posted ${data.extraStats.jobsPosted}`}
            />

            <Chip
                size="small"
                icon={<WorkOutlineRoundedIcon />}
                label={`Open jobs ${data.extraStats.openJobs}`}
            />

            <Chip
                size="small"
                icon={<FactCheckRoundedIcon />}
                label={`Completed contracts ${data.extraStats.completedContracts}`}
            />

            <Chip
                size="small"
                icon={<CalendarMonthRoundedIcon />}
                label={`Last active ${data.extraStats.lastActive}`}
            />
        </Stack>
    );
}
