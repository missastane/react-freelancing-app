import { Button } from "@mui/material";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { useTranslation } from "react-i18next";

import { useOAuthRedirect } from "../../../hooks/oauth/useOAuthRedirect";
import { useNotification } from "../../../hooks/useNotification";

const LinkedInOAuthButton = () => {
    const { t } = useTranslation();
    const { showNotification } = useNotification();

    const oauthMutation = useOAuthRedirect();

    const handleClick = () => {
        oauthMutation.mutate("linkedin-openid", {
            onSuccess: (url) => {
                window.location.assign(url);
            },
            onError: (error) => {
                showNotification(
                    error?.response?.data?.message ||
                        t("errors.somethingWentWrong"),
                    "error"
                );
            },
        });
    };

    return (
        <Button
            type="button"
            size="large"
            variant="outlined"
            startIcon={<LinkedInIcon />}
            sx={{ py: 1.1 }}
            onClick={handleClick}
            disabled={oauthMutation.isPending}
        >
            {oauthMutation.isPending
                ? t("common.loading")
                : t("auth.login.linkedinSignIn")}
        </Button>
    );
};

export default LinkedInOAuthButton;