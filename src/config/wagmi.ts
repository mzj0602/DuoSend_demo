import { getDefaultConfig } from '@rainbow-me/rainbowkit'
import { sepolia } from 'wagmi/chains'
import { http } from 'wagmi'

// 在 .env 文件中设置 VITE_WALLETCONNECT_PROJECT_ID（从 https://cloud.walletconnect.com 免费申请）
// 未设置时使用占位值：MetaMask 等注入钱包仍可正常使用，WalletConnect 扫码连接不可用
const WALLETCONNECT_PROJECT_ID = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || 'DEMO_PLACEHOLDER'

export const wagmiConfig = getDefaultConfig({
  appName: 'DuoSend',
  projectId: WALLETCONNECT_PROJECT_ID,
  chains: [sepolia],
  transports: {
    [sepolia.id]: http(),
  },
})
