"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { type ReactNode, useState } from "react"
import { ThirdwebProvider } from "@thirdweb-dev/react"
import { createThirdwebConfig } from "@/thirdwebConfig"

export function Providers(props: { children: ReactNode }) {
    const [queryClient] = useState(() => new QueryClient())

    // create config lazily inside the client component
    const config = createThirdwebConfig()

    return (
        <ThirdwebProvider
            clientId={config.clientId}
            supportedChains={config.supportedChains}
        >
            <QueryClientProvider client={queryClient}>
                {props.children}
            </QueryClientProvider>
        </ThirdwebProvider>
    )
}
