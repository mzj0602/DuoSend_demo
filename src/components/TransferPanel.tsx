import { useState } from 'react'
import { useAccount } from 'wagmi'
import { useWallet } from '@solana/wallet-adapter-react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { useEthTransfer } from '../hooks/useEthTransfer'
import { useSolTransfer } from '../hooks/useSolTransfer'
import { StatusBadge } from './ui/StatusBadge'

type Chain = 'eth' | 'sol'

const CHAINS = [
  {
    id: 'eth' as Chain,
    label: 'ETH',
    network: 'Sepolia 测试网',
    icon: 'Ξ',
    iconBg: 'bg-blue-500/20',
    placeholder: '0x...',
    unit: 'ETH',
    step: '0.001',
    amountPlaceholder: '0.001',
    accent: 'blue',
  },
  {
    id: 'sol' as Chain,
    label: 'SOL',
    network: 'Devnet 测试网',
    icon: '◎',
    iconBg: 'bg-purple-500/20',
    placeholder: 'Solana 公钥地址...',
    unit: 'SOL',
    step: '0.01',
    amountPlaceholder: '0.1',
    accent: 'purple',
  },
]

function EthForm() {
  const { isConnected } = useAccount()
  const [to, setTo] = useState('')
  const [amount, setAmount] = useState('')
  const { transfer, status, hash, error, reset } = useEthTransfer()
  const chain = CHAINS[0]
  const isLoading = status === 'pending' || status === 'confirming'

  const handleReset = () => { reset(); setTo(''); setAmount('') }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-center">
        <ConnectButton chainStatus="icon" accountStatus="avatar" showBalance={true} />
      </div>
      {isConnected && (
        <div className="flex flex-col gap-3">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">收款地址</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors font-mono"
              placeholder={chain.placeholder}
              value={to}
              onChange={e => setTo(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">金额 ({chain.unit})</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder={chain.amountPlaceholder}
              type="number"
              step={chain.step}
              min="0"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <button
            onClick={() => transfer(to, amount)}
            disabled={isLoading || !to || !amount}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 rounded-xl transition-all duration-200 cursor-pointer disabled:cursor-not-allowed"
          >
            {isLoading ? '处理中...' : `发送 ${chain.unit}`}
          </button>
          <StatusBadge status={status} />
          {error && (
            <div className="flex flex-col gap-2">
              <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{error}</div>
              <button onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-300 transition-colors cursor-pointer">发起新交易</button>
            </div>
          )}
          {hash && status === 'success' && (
            <div className="flex flex-col gap-2">
              <div className="text-xs text-gray-400 break-all bg-gray-800 rounded-lg px-3 py-2 font-mono">{hash}</div>
              <a href={`https://sepolia.etherscan.io/tx/${hash}`} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:text-blue-300 underline text-center">在 Etherscan 查看 ↗</a>
              <button onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-300 transition-colors cursor-pointer">发起新交易</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function SolForm() {
  const { connected } = useWallet()
  const [to, setTo] = useState('')
  const [amount, setAmount] = useState('')
  const { transfer, status, signature, error, reset } = useSolTransfer()
  const chain = CHAINS[1]
  const isLoading = status === 'pending' || status === 'confirming'

  const handleReset = () => { reset(); setTo(''); setAmount('') }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-center [&_.wallet-adapter-button]:!rounded-xl [&_.wallet-adapter-button]:!font-semibold">
        <WalletMultiButton />
      </div>
      {connected && (
        <div className="flex flex-col gap-3">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">收款地址</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors font-mono"
              placeholder={chain.placeholder}
              value={to}
              onChange={e => setTo(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">金额 ({chain.unit})</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
              placeholder={chain.amountPlaceholder}
              type="number"
              step={chain.step}
              min="0"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              disabled={isLoading}
            />
          </div>
          <button
            onClick={() => transfer(to, amount)}
            disabled={isLoading || !to || !amount}
            className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 rounded-xl transition-all duration-200 cursor-pointer disabled:cursor-not-allowed"
          >
            {isLoading ? '处理中...' : `发送 ${chain.unit}`}
          </button>
          <StatusBadge status={status} />
          {error && (
            <div className="flex flex-col gap-2">
              <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{error}</div>
              <button onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-300 transition-colors cursor-pointer">发起新交易</button>
            </div>
          )}
          {signature && status === 'success' && (
            <div className="flex flex-col gap-2">
              <div className="text-xs text-gray-400 break-all bg-gray-800 rounded-lg px-3 py-2 font-mono">{signature}</div>
              <a href={`https://explorer.solana.com/tx/${signature}?cluster=devnet`} target="_blank" rel="noopener noreferrer" className="text-xs text-purple-400 hover:text-purple-300 underline text-center">在 Solana Explorer 查看 ↗</a>
              <button onClick={handleReset} className="text-xs text-gray-500 hover:text-gray-300 transition-colors cursor-pointer">发起新交易</button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export function TransferPanel() {
  const [activeChain, setActiveChain] = useState<Chain>('eth')
  const chain = CHAINS.find(c => c.id === activeChain)!

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col gap-5 w-full max-w-md mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full ${chain.iconBg} flex items-center justify-center text-xl`}>
          {chain.icon}
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Web3 转账</h2>
          <p className="text-xs text-gray-500">{chain.network}</p>
        </div>
      </div>

      {/* Chain selector */}
      <div>
        <label className="text-xs text-gray-400 mb-1 block">选择链</label>
        <select
          value={activeChain}
          onChange={e => setActiveChain(e.target.value as Chain)}
          className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gray-500 transition-colors cursor-pointer"
        >
          {CHAINS.map(c => (
            <option key={c.id} value={c.id}>
              {c.icon}  {c.label} · {c.network}
            </option>
          ))}
        </select>
      </div>

      {/* Form */}
      {activeChain === 'eth' ? <EthForm /> : <SolForm />}
    </div>
  )
}
