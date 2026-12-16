import React from "react";
import { Box, Card, CardContent, Stack, Typography } from "@mui/material";

export default function ProfileStatCard({ icon, label, value }) {
    return (
        <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent sx={{ py: 1.6 }}>
                <Stack direction="row" spacing={1.2} alignItems="center">
                    <Box sx={{ opacity: 0.9 }}>
                        {icon}
                    </Box>

                    <Box sx={{ minWidth: 0 }}>
                        <Typography variant="caption" color="text.secondary">
                            {label}
                        </Typography>

                        <Typography sx={{ fontWeight: 900 }} noWrap>
                            {value}
                        </Typography>
                    </Box>
                </Stack>
            </CardContent>
        </Card>
    );
}