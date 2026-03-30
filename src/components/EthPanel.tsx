import { useState } from 'react'
import { useAccount } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useEthTransfer } from '../hooks/useEthTransfer'
import { StatusBadge } from './ui/StatusBadge'

export function EthPanel() {
  const { isConnected } = useAccount()
  const [to, setTo] = useState('')
  const [amount, setAmount] = useState('')
  const { transfer, status, hash, error, reset } = useEthTransfer()

  const isLoading = status === 'pending' || status === 'confirming'

  const handleSend = () => {
    transfer(to, amount)
  }

  const handleReset = () => {
    reset()
    setTo('')
    setAmount('')
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-xl">
          Ξ
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">ETH 转账</h2>
          <p className="text-xs text-gray-500">Sepolia 测试网</p>
        </div>
      </div>

      {/* Wallet Connect */}
      <div className="flex justify-center">
        <ConnectButton
          chainStatus="icon"
          accountStatus="avatar"
          showBalance={true}
        />
      </div>

      {/* Form */}
      {isConnected && (
        <div className="flex flex-col gap-3">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">收款地址</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors font-mono"
              placeholder="0x..."
              value={to}
              onChange={(e) => setTo(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="text-xs text-gray-400 mb-1 block">金额 (ETH)</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="0.001"
              type="number"
              step="0.001"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <button
            onClick={handleSend}
            disabled={isLoading || !to || !amount}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 rounded-xl transition-all duration-200 cursor-pointer disabled:cursor-not-allowed"
          >
            {isLoading ? '处理中...' : '发送 ETH'}
          </button>

          <StatusBadge status={status} />

          {error && (
            <div className="flex flex-col gap-2">
              <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                {error}
              </div>
              <button
                onClick={handleReset}
                className="text-xs text-gray-500 hover:text-gray-300 transition-colors cursor-pointer"
              >
                发起新交易
              </button>
            </div>
          )}

          {hash && status === 'success' && (
            <div className="flex flex-col gap-2">
              <div className="text-xs text-gray-400 break-all bg-gray-800 rounded-lg px-3 py-2 font-mono">
                {hash}
              </div>
              <a
                href={`https://sepolia.etherscan.io/tx/${hash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-400 hover:text-blue-300 underline text-center"
              >
                在 Etherscan 查看 ↗
              </a>
              <button
                onClick={handleReset}
                className="text-xs text-gray-500 hover:text-gray-300 transition-colors cursor-pointer"
              >
                发起新交易
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
