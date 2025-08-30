"use client"

import { getDefaultConfig } from "@rainbow-me/rainbowkit"
import { arbitrum, base, mainnet, optimism, anvil, zksync, sepolia } from "wagmi/chains"

// Export a factory so the RainbowKit config is created lazily at runtime
// rather than at module import time. This avoids evaluating browser-only
// code (which may access indexedDB) when modules are imported on the server.
export function createRainbowKitConfig() {
    return getDefaultConfig({
        appName: "Synpress template",
        projectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!,
        chains: [mainnet, optimism, arbitrum, base, zksync, sepolia, anvil],
        ssr: false,
    })
}
