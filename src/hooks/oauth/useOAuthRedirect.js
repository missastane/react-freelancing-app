import { useMutation } from "@tanstack/react-query";
import { getOAuthRedirectUrl } from "../../services/oauth.service";

export const useOAuthRedirect = () => {
    return useMutation({
        mutationFn: getOAuthRedirectUrl,
    });
};