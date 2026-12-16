
import React from "react";
import {
    Divider,
    List,
    ListItem,
    ListItemText,
    Stack,
    Typography,
} from "@mui/material";

import StarRoundedIcon from "@mui/icons-material/StarRounded";

import ProfileSection from "../shared/ProfileSection";

export default function ReviewsTab({ data }) {
    return (
        <ProfileSection title="Freelancer Reviews">
            <List disablePadding>
                {data.reviews.map((review, index) => (
                    <React.Fragment key={index}>
                        <ListItem disableGutters sx={{ py: 1 }}>
                            <ListItemText
                                primary={
                                    <Stack
                                        direction="row"
                                        justifyContent="space-between"
                                        gap={2}
                                    >
                                        <Typography sx={{ fontWeight: 900 }}>
                                            {review.title}
                                        </Typography>

                                        <Stack
                                            direction="row"
                                            spacing={0.5}
                                            alignItems="center"
                                        >
                                            <StarRoundedIcon fontSize="small" />

                                            <Typography sx={{ fontWeight: 900 }}>
                                                {review.rating}
                                            </Typography>
                                        </Stack>
                                    </Stack>
                                }
                                secondary={review.note}
                            />
                        </ListItem>

                        {index !== data.reviews.length - 1 && <Divider />}
                    </React.Fragment>
                ))}
            </List>
        </ProfileSection>
    );
}
