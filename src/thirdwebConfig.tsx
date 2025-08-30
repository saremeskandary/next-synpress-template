"use client"

import { Ethereum, Arbitrum, Base, Optimism, Sepolia } from "@thirdweb-dev/chains"

// Export a factory so the Thirdweb config is created lazily at runtime
// rather than at module import time. This avoids evaluating browser-only
// code when modules are imported on the server.
export function createThirdwebConfig() {
    return {
        clientId: process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID || "your-client-id-here",
        supportedChains: [Ethereum, Optimism, Arbitrum, Base, Sepolia],
    }
}
