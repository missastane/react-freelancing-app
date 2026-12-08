import { useMutation } from "@tanstack/react-query";
import { registerOAuthUser } from "../../services/oauth.service";

export const useOAuthRegister = () => {
    return useMutation({
        mutationFn: registerOAuthUser,
    });
};