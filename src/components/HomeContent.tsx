"use client"

import { useAddress, useDisconnect, useBalance } from "@thirdweb-dev/react"

export default function HomeContent() {
    const address = useAddress()
    const disconnect = useDisconnect()
    const { data: balance } = useBalance()

    return (
        <main className="flex flex-col items-center justify-center h-screen text-center p-8">
            <h1 className="text-4xl font-bold mb-8">Welcome to the Synpress testing template.</h1>

            {address ? (
                <div className="space-y-4">
                    <p className="text-lg">Connected to wallet:</p>
                    <p className="font-mono text-sm p-2 rounded">
                        {address}
                    </p>
                    {balance && (
                        <p className="text-lg">
                            Balance: {balance.displayValue} {balance.symbol}
                        </p>
                    )}
                    <button
                        onClick={disconnect}
                        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                    >
                        Disconnect Wallet
                    </button>
                </div>
            ) : (
                <p className="text-lg text-gray-600">
                    Connect your wallet using the button in the header to get started.
                </p>
            )}
        </main>
    )
}
