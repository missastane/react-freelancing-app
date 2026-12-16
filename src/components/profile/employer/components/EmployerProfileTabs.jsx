
import React from "react";
import { Box, Card, Tabs, Tab } from "@mui/material";

export default function EmployerProfileTabs({ value, onChange, children }) {
    const a11yProps = (index) => ({
        id: `employer-profile-tab-${index}`,
        "aria-controls": `employer-profile-tabpanel-${index}`,
    });

    return (
        <Card
            sx={(theme) => ({
                borderRadius: 3,
                overflow: "hidden",
                border: `1px solid ${
                    theme.palette.surface?.border || theme.palette.divider
                }`,
            })}
        >
            <Box
                sx={(theme) => ({
                    px: 1,
                    bgcolor: theme.palette.background.paper,
                    borderBottom: `1px solid ${
                        theme.palette.surface?.border || theme.palette.divider
                    }`,
                })}
            >
                <Tabs
                    value={value}
                    onChange={(_, newValue) => onChange(newValue)}
                    variant="scrollable"
                    scrollButtons="auto"
                    sx={{
                        "& .MuiTab-root": {
                            fontWeight: 900,
                            textTransform: "none",
                            minHeight: 48,
                        },
                    }}
                >
                    <Tab label="Overview" {...a11yProps(0)} />
                    <Tab label="Hiring History" {...a11yProps(1)} />
                    <Tab label="Reviews" {...a11yProps(2)} />
                    <Tab label="Open Jobs" {...a11yProps(3)} />
                </Tabs>
            </Box>

            <Box sx={{ p: { xs: 2, sm: 2.25 } }}>
                {children}
            </Box>
        </Card>
    );
}
