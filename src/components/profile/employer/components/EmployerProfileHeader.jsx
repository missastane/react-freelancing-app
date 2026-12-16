
import React from "react";
import {
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Stack,
    Typography,
} from "@mui/material";

import EditRoundedIcon from "@mui/icons-material/EditRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";

export default function EmployerProfileHeader({ data }) {
    return (
        <Card sx={{ borderRadius: 3 }}>
            <CardContent>
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    alignItems={{ sm: "center" }}
                >
                    <Stack
                        direction="row"
                        spacing={1.5}
                        alignItems="center"
                        sx={{ flex: 1, minWidth: 0 }}
                    >
                        <Avatar sx={{ width: 64, height: 64 }}>
                            A
                        </Avatar>

                        <Box sx={{ minWidth: 0 }}>
                            <Stack
                                direction="row"
                                spacing={1}
                                alignItems="center"
                                flexWrap="wrap"
                            >
                                <Typography
                                    variant="h6"
                                    sx={{ fontWeight: 900 }}
                                    noWrap
                                >
                                    {data.name}
                                </Typography>

                                <Chip size="small" label="Client" />

                                {data.verifiedPayment && (
                                    <Chip
                                        size="small"
                                        icon={<VerifiedRoundedIcon />}
                                        label="Verified Payment"
                                    />
                                )}

                                {data.onTimePayer && (
                                    <Chip
                                        size="small"
                                        icon={<CheckCircleRoundedIcon />}
                                        label="On-time Payer"
                                    />
                                )}

                                {data.topClient && (
                                    <Chip size="small" label="Top Client" />
                                )}
                            </Stack>

                            <Typography sx={{ fontWeight: 800 }} noWrap>
                                {data.title}
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                noWrap
                            >
                                {data.location} • Member since {data.memberSince}
                            </Typography>
                        </Box>
                    </Stack>

                    <Stack
                        direction="row"
                        spacing={1}
                        justifyContent="flex-end"
                    >
                        <Button
                            variant="contained"
                            startIcon={<EditRoundedIcon />}
                            sx={{
                                borderRadius: 2.5,
                                fontWeight: 900,
                                textTransform: "none",
                            }}
                        >
                            Edit
                        </Button>

                        <Button
                            variant="outlined"
                            sx={{
                                borderRadius: 2.5,
                                fontWeight: 900,
                                textTransform: "none",
                            }}
                        >
                            Share
                        </Button>
                    </Stack>
                </Stack>
            </CardContent>
        </Card>
    );
}
