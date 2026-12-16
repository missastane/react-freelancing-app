import React from "react";
import { Box } from "@mui/material";

export default function ProfileTabPanel({ value, index, children }) {
    if (value !== index) return null;

    return <Box sx={{ mt: 2 }}>{children}</Box>;
}