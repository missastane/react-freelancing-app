
import React from "react";
import { Chip, Stack, Typography } from "@mui/material";

import ProfileSection from "../../shared/ProfileSection";
import QuickSummary from "./QuickSummary";

export default function OverviewTab({ data }) {
    return (
        <Stack spacing={2}>
            <ProfileSection title="About">
                <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>
                    {data.about}
                </Typography>
            </ProfileSection>

            <ProfileSection title="Quick Summary">
                <QuickSummary data={data} />
            </ProfileSection>
        </Stack>
    );
}
