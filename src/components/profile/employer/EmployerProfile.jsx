
import React, { useState } from "react";
import { Grid, Stack } from "@mui/material";

import PaidRoundedIcon from "@mui/icons-material/PaidRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import WorkOutlineRoundedIcon from "@mui/icons-material/WorkOutlineRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import FactCheckRoundedIcon from "@mui/icons-material/FactCheckRounded";

import EmployerProfileHeader from "./components/EmployerProfileHeader";
import EmployerProfileTabs from "./components/EmployerProfileTabs";
import OverviewTab from "./components/overview/OverviewTab";
import HiringHistoryTab from "./components/HiringHistoryTab";
import ReviewsTab from "./components/ReviewsTab";
import OpenJobsTab from "./components/OpenJobsTab";

import ProfileStatCard from "./shared/ProfileStatCard";
import ProfileTabPanel from "./shared/ProfileTabPanel";

export default function EmployerProfile() {
    // TODO: بعداً اطلاعات از API دریافت می‌شود.
    const data = {
        name: "Acme Inc.",
        title: "Product & Services",
        location: "USA",
        memberSince: "2024",
        about:
            "We hire long-term freelancers for product design, frontend, and backend work. Clear requirements, on-time payments.",

        stats: {
            totalSpent: "$12,480",
            hireRate: "78%",
            avgHourlyPaid: "$19/hr",
            responseTime: "3h",
            activeContracts: "3",
        },

        reviews: [
            {
                title: "Great client",
                rating: 5,
                note: "Fast feedback and smooth communication.",
            },
            {
                title: "Paid on time",
                rating: 4.9,
                note: "Clear scope, professional.",
            },
        ],

        openJobs: [
            {
                title: "React UI improvements",
                note: "Short-term, UI polishing",
            },
            {
                title: "Laravel API optimization",
                note: "Performance + caching",
            },
        ],

        verifiedPayment: true,
        onTimePayer: true,
        topClient: true,

        extraStats: {
            jobsPosted: "14",
            openJobs: "2",
            completedContracts: "9",
            lastActive: "Today",
        },

        hiringHistory: [
            {
                title: "Website Redesign",
                freelancer: "John Doe",
                date: "Feb 2026 — Mar 2026",
                amount: "$1,250",
                rating: 5,
                note: "Smooth process, clear scope, fast feedback.",
            },
            {
                title: "API Bug Fixes",
                freelancer: "North Studio",
                date: "Jan 2026",
                amount: "$450",
                rating: 4.8,
                note: "Quick turnaround, payment released on time.",
            },
            {
                title: "Landing Page Build",
                freelancer: "Bright Media",
                date: "Dec 2025",
                amount: "$300",
                rating: 5,
                note: "Great communication and delivery.",
            },
        ],
    };

    const [tab, setTab] = useState(0);

    return (
        <Grid container spacing={2}>
            {/* Main content */}
            <Grid
                item
                xs={12}
                md={10}
                sx={{ minWidth: { xs: 0, md: "78%" } }}
            >
                <Stack spacing={2}>
                    <EmployerProfileHeader data={data} />

                    <EmployerProfileTabs
                        value={tab}
                        onChange={setTab}
                    >
                        <ProfileTabPanel value={tab} index={0}>
                            <OverviewTab data={data} />
                        </ProfileTabPanel>

                        <ProfileTabPanel value={tab} index={1}>
                            <HiringHistoryTab data={data} />
                        </ProfileTabPanel>

                        <ProfileTabPanel value={tab} index={2}>
                            <ReviewsTab data={data} />
                        </ProfileTabPanel>

                        <ProfileTabPanel value={tab} index={3}>
                            <OpenJobsTab data={data} />
                        </ProfileTabPanel>
                    </EmployerProfileTabs>
                </Stack>
            </Grid>

            {/* Sidebar */}
            <Grid
                xs={12}
                md="auto"
                sx={{
                    width: { xs: "100%", md: "20%" },
                    flexShrink: 0,
                }}
            >
                <Stack
                    spacing={2}
                    sx={{
                        position: { md: "sticky" },
                        top: { md: 16 },
                    }}
                >
                    <ProfileStatCard
                        icon={<PaidRoundedIcon />}
                        label="Total spent"
                        value={data.stats.totalSpent}
                    />

                    <ProfileStatCard
                        icon={<WorkOutlineRoundedIcon />}
                        label="Active contracts"
                        value={data.stats.activeContracts}
                    />

                    <ProfileStatCard
                        icon={<BoltRoundedIcon />}
                        label="Hire rate"
                        value={data.stats.hireRate}
                    />

                    <ProfileStatCard
                        icon={<BoltRoundedIcon />}
                        label="Avg hourly paid"
                        value={data.stats.avgHourlyPaid}
                    />

                    <ProfileStatCard
                        icon={<BoltRoundedIcon />}
                        label="Avg response time"
                        value={data.stats.responseTime}
                    />

                    <ProfileStatCard
                        icon={<AssignmentRoundedIcon />}
                        label="Jobs posted"
                        value={data.extraStats.jobsPosted}
                    />

                    <ProfileStatCard
                        icon={<WorkOutlineRoundedIcon />}
                        label="Open jobs"
                        value={data.extraStats.openJobs}
                    />

                    <ProfileStatCard
                        icon={<FactCheckRoundedIcon />}
                        label="Completed contracts"
                        value={data.extraStats.completedContracts}
                    />
                </Stack>
            </Grid>
        </Grid>
    );
}
