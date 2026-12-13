import { Stack } from "@mui/material";
import ConnectedAccountCard from "./ConnectedAccountCard";

export default function ConnectedAccountList({
    providers,
    accounts,
    onConnect,
    onDisconnect,
    isConnecting,
    isDisconnecting,
}) {
    return (
        <Stack spacing={1.5}>
            {providers.map((provider) => {
                const account = accounts[provider.key];
                const connected = Boolean(account);

                return (
                    <ConnectedAccountCard
                        key={provider.key}
                        provider={provider.name}
                        description={provider.description}
                        connected={connected}
                        email={account?.provider_email}
                        recommended={provider.recommended}
                        dangerHint={provider.dangerHint}
                        onConnect={() => onConnect(provider.key)}
                        onDisconnect={() => onDisconnect(provider.key)}
                        isConnecting={isConnecting === provider.key}
                        isDisconnecting={
                            isDisconnecting === provider.key
                        }
                    />
                );
            })}
        </Stack>
    );
}