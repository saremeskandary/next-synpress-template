import basicSetup, { PASSWORD } from '../wallet-setup/basic.setup'
import { testWithSynpress } from '@synthetixio/synpress'
import { MetaMask, metaMaskFixtures } from '@synthetixio/synpress/playwright'

// Set up the test environment with Synpress and MetaMask fixtures, using the basic setup configuration
const test = testWithSynpress(metaMaskFixtures(basicSetup))

const { expect } = test

test('should connect wallet from header', async ({ context, page, metamaskPage, extensionId }) => {
  // Create a new MetaMask instance with the provided context, page, password, and extension ID
  const metamask = new MetaMask(context, metamaskPage, PASSWORD, extensionId)

  // Navigate to the root page and wait for it to load
  console.log('Navigating to page...')
  await page.goto('/')

  // Wait for the page to be fully loaded
  await page.waitForLoadState('networkidle')

  // Wait for the connect button to be visible - using the correct data-test attribute
  console.log('Waiting for connect button...')
  await expect(page.locator('[data-test="connect-wallet-button"]')).toBeVisible({ timeout: 50000 })
  console.log('Waiting completed')

  // Click the connect wallet button to open the modal
  console.log('Clicking connect wallet button...')
  await page.locator('[data-test="connect-wallet-button"]').click()

  // Wait for the wallet selection modal to appear and select MetaMask
  console.log('Waiting for wallet modal and selecting MetaMask...')
  await page.waitForTimeout(1000) // Wait for modal to open

  // Look for MetaMask in the wallet list and click it
  // MetaMask should be the first option in the list
  const metamaskOption = page.locator('text=MetaMask').first()
  await expect(metamaskOption).toBeVisible({ timeout: 10000 })
  await metamaskOption.click()

  // Now connect to the dapp using MetaMask
  console.log('Connecting to dapp...')
  await metamask.connectToDapp()

  // Wait a bit for the connection to complete
  await page.waitForTimeout(2000)

  // Add the custom Anvil network
  console.log('Adding Anvil network...')
  const customNetwork = {
    name: 'Anvil',
    rpcUrl: 'http://127.0.0.1:8545',
    chainId: 31337,
    symbol: 'ETH'
  }
  await metamask.addNetwork(customNetwork)

  // Wait for network switch to complete
  await page.waitForTimeout(2000)

  // Verify that the wallet is connected by checking if the wallet address is displayed
  // After connection, the ConnectWallet component shows the wallet address instead of the connect button
  console.log('Verifying wallet connection...')
  await expect(page.locator('text=Connected to wallet:')).toBeVisible({ timeout: 30000 })

  // Additional verification - check if there's a wallet address displayed in the main content
  // Use the more specific selector from the HomeContent component
  await expect(page.locator('p.font-mono.text-sm.p-2.rounded')).toBeVisible({ timeout: 30000 })

  console.log('Test completed successfully!')
})