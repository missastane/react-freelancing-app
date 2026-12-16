
import React from "react";
import {
    Button,
    Divider,
    List,
    ListItem,
    ListItemText,
    Stack,
    Typography,
} from "@mui/material";

import StarRoundedIcon from "@mui/icons-material/StarRounded";

import ProfileSection from "../shared/ProfileSection";

export default function HiringHistoryTab({ data }) {
    return (
        <ProfileSection
            title="Hiring History"
            action={
                <Button
                    size="small"
                    sx={{
                        fontWeight: 900,
                        textTransform: "none",
                    }}
                >
                    View all
                </Button>
            }
        >
            <List disablePadding>
                {data.hiringHistory.map((item, index) => (
                    <React.Fragment key={index}>
                        <ListItem disableGutters sx={{ py: 1 }}>
                            <ListItemText
                                primary={
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        gap={2}
                                        flexWrap="wrap"
                                    >
                                        <Typography sx={{ fontWeight: 900 }}>
                                            {item.title} •{" "}
                                            <span style={{ fontWeight: 800 }}>
                                                {item.freelancer}
                                            </span>
                                        </Typography>

                                        <Stack
                                            direction="row"
                                            spacing={1}
                                            alignItems="center"
                                            flexWrap="wrap"
                                            justifyContent="flex-end"
                                        >
                                            <Typography
                                                sx={{ fontWeight: 900 }}
                                                noWrap
                                            >
                                                {item.amount}
                                            </Typography>

                                            <Stack
                                                direction="row"
                                                spacing={0.5}
                                                alignItems="center"
                                            >
                                                <StarRoundedIcon fontSize="small" />
                                                <Typography sx={{ fontWeight: 900 }}>
                                                    {item.rating}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    </Stack>
                                }
                                secondary={
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        gap={2}
                                        flexWrap="wrap"
                                    >
                                        <Typography color="text.secondary">
                                            {item.note}
                                        </Typography>

                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                            noWrap
                                        >
                                            {item.date}
                                        </Typography>
                                    </Stack>
                                }
                            />
                        </ListItem>

                        {index !== data.hiringHistory.length - 1 && (
                            <Divider />
                        )}
                    </React.Fragment>
                ))}
            </List>
        </ProfileSection>
    );
}
