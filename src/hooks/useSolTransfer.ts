import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { SystemProgram, Transaction, PublicKey, LAMPORTS_PER_SOL } from '@solana/web3.js'
import { useState, useCallback } from 'react'
import type { TxStatus } from './useEthTransfer'

export function useSolTransfer() {
  const { connection } = useConnection()
  const { publicKey, sendTransaction, connected } = useWallet()
  const [status, setStatus] = useState<TxStatus>('idle')
  const [signature, setSignature] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const transfer = useCallback(
    async (to: string, amount: string) => {
      setError(null)
      setSignature(null)

      if (!connected || !publicKey) {
        setError('请先连接钱包')
        return
      }

      let toPubkey: PublicKey
      try {
        toPubkey = new PublicKey(to)
      } catch {
        setError('无效的 SOL 地址')
        return
      }

      if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
        setError('请输入有效金额')
        return
      }

      try {
        setStatus('pending')
        const lamports = Math.round(parseFloat(amount) * LAMPORTS_PER_SOL)

        const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash()

        const tx = new Transaction({ recentBlockhash: blockhash, feePayer: publicKey }).add(
          SystemProgram.transfer({
            fromPubkey: publicKey,
            toPubkey,
            lamports,
          })
        )

        const sig = await sendTransaction(tx, connection)
        setSignature(sig)
        setStatus('confirming')

        await connection.confirmTransaction({ signature: sig, blockhash, lastValidBlockHeight }, 'confirmed')
        setStatus('success')
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : '交易失败'
        setError(msg)
        setStatus('error')
      }
    },
    [connection, publicKey, sendTransaction, connected]
  )

  const reset = () => {
    setStatus('idle')
    setSignature(null)
    setError(null)
  }

  return { transfer, status, signature, error, reset }
}
