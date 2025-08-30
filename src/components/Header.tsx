"use client"

import { ConnectWallet } from "@thirdweb-dev/react"

export default function Header() {
    return (
        <nav className="px-8 py-4.5 border-b-[1px] border-zinc-100 flex flex-row justify-between items-center bg-white xl:min-h-[77px]">
            <div className="flex items-center gap-2.5 md:gap-6">
                <a href="/" className="flex items-center gap-1 text-zinc-800">
                    <h1 className="font-bold text-2xl hidden md:block">Synpress template</h1>
                </a>

            </div>
            <div className="flex items-center gap-4">
                <ConnectWallet
                    theme="light"
                    btnTitle="Connect Wallet"
                    modalSize="wide"
                    data-testid="thirdweb-connect-button"
                    data-test="connect-wallet-button"
                />
            </div>
        </nav>
    )
}
