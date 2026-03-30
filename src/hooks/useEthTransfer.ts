import { useSendTransaction, useWaitForTransactionReceipt } from 'wagmi'
import { parseEther, isAddress } from 'viem'
import { useState } from 'react'

export type TxStatus = 'idle' | 'pending' | 'confirming' | 'success' | 'error'

export function useEthTransfer() {
  const [error, setError] = useState<string | null>(null)

  const {
    sendTransaction,
    data: hash,
    isPending,
    error: sendError,
    reset,
  } = useSendTransaction()

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const status: TxStatus = (() => {
    if (isSuccess) return 'success'
    if (isConfirming) return 'confirming'
    if (isPending) return 'pending'
    if (sendError || error) return 'error'
    return 'idle'
  })()

  const transfer = (to: string, amount: string) => {
    setError(null)
    if (!isAddress(to)) {
      setError('无效的 ETH 地址')
      return
    }
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setError('请输入有效金额')
      return
    }
    sendTransaction({ to: to as `0x${string}`, value: parseEther(amount) })
  }

  const resetState = () => {
    reset()
    setError(null)
  }

  return {
    transfer,
    status,
    hash,
    error: sendError?.message || error,
    reset: resetState,
  }
}
