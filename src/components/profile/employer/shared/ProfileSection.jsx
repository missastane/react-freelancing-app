import React from "react";
import { Card, CardContent, Stack, Typography } from "@mui/material";

export default function ProfileSection({ title, action, children }) {
    return (
        <Card sx={{ borderRadius: 3 }}>
            <CardContent>
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{ mb: 1.25 }}
                >
                    <Typography sx={{ fontWeight: 900 }}>
                        {title}
                    </Typography>

                    {action}
                </Stack>

                {children}
            </CardContent>
        </Card>
    );
}