import { useMutation } from "@tanstack/react-query";
import {
    getConnectedAccountRedirectUrl,
} from "../../services/oauth.service";

export const useConnectAccountRedirect = () => {
    return useMutation({
        mutationFn: getConnectedAccountRedirectUrl,
    });
};