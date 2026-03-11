"use client"

import { createAppKit } from '@reown/appkit/react'
import { EthersAdapter } from '@reown/appkit-adapter-ethers'
import { sepolia } from '@reown/appkit/networks'

// 1. Get projectId at https://cloud.reown.com
const projectId = 'e4653fb822f42cd46e45550add2d1e7e' 

const networks = [sepolia]

const metadata = {
  name: 'TrustLance',
  description: 'AI-Powered Decentralized Freelancing',
  url: 'https://trustlance.com',
  icons: ['https://avatars.githubusercontent.com/u/37784886']
}

createAppKit({
  adapters: [new EthersAdapter()],
  networks: networks as any,
  metadata, 
  projectId,
  features: { analytics: true }
})

export function Web3Provider({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}