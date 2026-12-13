
import api from "../api/axios";
import {
    createOAuthPKCE,
    OAUTH_VERIFIER_STORAGE_KEY,
} from "../utils/oauth";

const authPrefix = "/auth";

const supportedProviders = ["google", "github", "linkedin-openid"];

export const getOAuthRedirectUrl = async (provider) => {
    if (!supportedProviders.includes(provider)) {
        throw new Error("Unsupported OAuth provider.");
    }

    const { codeVerifier, codeChallenge } = await createOAuthPKCE();

    sessionStorage.setItem(OAUTH_VERIFIER_STORAGE_KEY, codeVerifier);

    try {
        const response = await api.get(
            `${authPrefix}/oauth/${provider}/redirect`,
            {
                params: {
                    client_type: "web",
                    code_challenge: codeChallenge,
                },
            }
        );

        const url = response.data?.data?.url;

        if (!url) {
            throw new Error("OAuth redirect URL is missing.");
        }

        return url;
    } catch (error) {
        sessionStorage.removeItem(OAUTH_VERIFIER_STORAGE_KEY);
        throw error;
    }
};

export const exchangeOAuthCode = async (code, codeVerifier) => {
    const response = await api.post(
        `${authPrefix}/oauth/web/exchange`,
        {
            code,
            code_verifier: codeVerifier,
        }
    );

    return response.data;
};

export const registerOAuthUser = async (payload) => {
    const response = await api.post(
        `${authPrefix}/oauth/register`,
        {
            registration_token: payload.registration_token,
            role: payload.role,
            client_type: "web",
        }
    );

    return response.data;
};

export const getConnectedAccountRedirectUrl = async (provider) => {
    if (!supportedProviders.includes(provider)) {
        throw new Error("Unsupported OAuth provider.");
    }

    const { codeChallenge } = await createOAuthPKCE();

    const response = await api.get(
        `${authPrefix}/connected-accounts/${provider}/redirect`,
        {
            params: {
                client_type: "web",
                code_challenge: codeChallenge,
            },
        }
    );

    const url = response.data?.data?.url;

    if (!url) {
        throw new Error("OAuth redirect URL is missing.");
    }

    return url;
};