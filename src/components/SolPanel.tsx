import { useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { useSolTransfer } from '../hooks/useSolTransfer'
import { StatusBadge } from './ui/StatusBadge'

export function SolPanel() {
  const { connected } = useWallet()
  const [to, setTo] = useState('')
  const [amount, setAmount] = useState('')
  const { transfer, status, signature, error, reset } = useSolTransfer()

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
        <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-xl">
          ◎
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">SOL 转账</h2>
          <p className="text-xs text-gray-500">Devnet 测试网</p>
        </div>
      </div>

      {/* Wallet Connect */}
      <div className="flex justify-center [&_.wallet-adapter-button]:!rounded-xl [&_.wallet-adapter-button]:!font-semibold">
        <WalletMultiButton />
      </div>

      {/* Form */}
      {connected && (
        <div className="flex flex-col gap-3">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">收款地址</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors font-mono"
              placeholder="Solana 公钥地址..."
              value={to}
              onChange={(e) => setTo(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="text-xs text-gray-400 mb-1 block">金额 (SOL)</label>
            <input
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
              placeholder="0.1"
              type="number"
              step="0.01"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              disabled={isLoading}
            />
          </div>

          <button
            onClick={handleSend}
            disabled={isLoading || !to || !amount}
            className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 rounded-xl transition-all duration-200 cursor-pointer disabled:cursor-not-allowed"
          >
            {isLoading ? '处理中...' : '发送 SOL'}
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

          {signature && status === 'success' && (
            <div className="flex flex-col gap-2">
              <div className="text-xs text-gray-400 break-all bg-gray-800 rounded-lg px-3 py-2 font-mono">
                {signature}
              </div>
              <a
                href={`https://explorer.solana.com/tx/${signature}?cluster=devnet`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-purple-400 hover:text-purple-300 underline text-center"
              >
                在 Solana Explorer 查看 ↗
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
