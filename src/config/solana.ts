import { WalletAdapterNetwork } from '@solana/wallet-adapter-base'
import { clusterApiUrl } from '@solana/web3.js'
import { PhantomWalletAdapter, SolflareWalletAdapter } from '@solana/wallet-adapter-wallets'

export const solanaEndpoint = clusterApiUrl(WalletAdapterNetwork.Devnet)

export const solanaWallets = [
  new PhantomWalletAdapter(),
  new SolflareWalletAdapter(),
]
