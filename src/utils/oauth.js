
const generateRandomString = (length = 64) => {
    const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~";

    const randomValues = new Uint8Array(length);
    window.crypto.getRandomValues(randomValues);

    return Array.from(randomValues)
        .map((value) => characters[value % characters.length])
        .join("");
};

const base64UrlEncode = (buffer) => {
    return btoa(String.fromCharCode(...new Uint8Array(buffer)))
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");
};

export const createOAuthPKCE = async () => {
    const codeVerifier = generateRandomString(64);

    const encodedVerifier = new TextEncoder().encode(codeVerifier);

    const digest = await window.crypto.subtle.digest(
        "SHA-256",
        encodedVerifier
    );

    const codeChallenge = base64UrlEncode(digest);

    return {
        codeVerifier,
        codeChallenge,
    };
};

export const OAUTH_VERIFIER_STORAGE_KEY = "oauth_code_verifier";
