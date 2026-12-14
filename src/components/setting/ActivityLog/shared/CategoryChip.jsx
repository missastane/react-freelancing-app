import { Chip } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function CategoryChip({ category }) {
    const { t } = useTranslation();

    return (
        <Chip
            size="small"
            label={t(`settings.activityLog.categories.${category}`, {
                defaultValue: category ?? "-",
            })}
        />
    );
}