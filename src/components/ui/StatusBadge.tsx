import type { TxStatus } from '../../hooks/useEthTransfer'

const config: Record<TxStatus, { label: string; className: string }> = {
  idle: { label: '', className: '' },
  pending: {
    label: '⏳ 等待钱包签名...',
    className: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30',
  },
  confirming: {
    label: '🔄 链上确认中...',
    className: 'bg-blue-500/10 text-blue-400 border border-blue-500/30',
  },
  success: {
    label: '✅ 交易成功',
    className: 'bg-green-500/10 text-green-400 border border-green-500/30',
  },
  error: {
    label: '❌ 交易失败',
    className: 'bg-red-500/10 text-red-400 border border-red-500/30',
  },
}

export function StatusBadge({ status }: { status: TxStatus }) {
  if (status === 'idle') return null
  const { label, className } = config[status]
  return (
    <div className={`text-sm px-3 py-2 rounded-lg font-medium ${className}`}>{label}</div>
  )
}
