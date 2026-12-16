
import React from "react";
import {
    Button,
    Divider,
    List,
    ListItem,
    ListItemText,
} from "@mui/material";

import ProfileSection from "../shared/ProfileSection";

export default function OpenJobsTab({ data }) {
    return (
        <ProfileSection
            title="Open Jobs"
            action={
                <Button size="small">
                    View All
                </Button>
            }
        >
            <List disablePadding>
                {data.openJobs.map((job, index) => (
                    <React.Fragment key={index}>
                        <ListItem disableGutters>
                            <ListItemText
                                primary={job.title}
                                secondary={job.note}
                            />
                        </ListItem>

                        {index < data.openJobs.length - 1 && <Divider />}
                    </React.Fragment>
                ))}
            </List>
        </ProfileSection>
    );
}
