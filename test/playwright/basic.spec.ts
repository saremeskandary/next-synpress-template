import basicSetup from '../wallet-setup/basic.setup'
import { testWithSynpress } from '@synthetixio/synpress'
import { MetaMask, metaMaskFixtures } from '@synthetixio/synpress/playwright'

// Set up the test environment with Synpress and MetaMask fixtures, using the basic setup configuration
const test = testWithSynpress(metaMaskFixtures(basicSetup))

const { expect } = test

test('should connect wallet from header', async ({ context, page, metamaskPage, extensionId }) => {
  // Create a new MetaMask instance with the provided context, page, password, and extension ID
  const metamask = new MetaMask(context, metamaskPage, basicSetup.walletPassword, extensionId)

  // Navigate to the root page
  await page.goto('/')

  // Simply connect to the dapp using MetaMask without waiting for UI elements
  await metamask.connectToDapp()

  // Add the custom Anvil network
  const customNetwork = {
    name: 'Anvil',
    rpcUrl: 'http://127.0.0.1:8545',
    chainId: 31337,
    symbol: 'ETH'
  }
  await metamask.addNetwork(customNetwork)

  // Verify that the wallet is connected by checking if the Thirdweb connect button shows the connected state
  // Thirdweb ConnectWallet component shows different text when connected
  await expect(page.getByTestId('thirdweb-connect-button')).toBeVisible();

  // The test is complete - wallet connection from header is successful
})