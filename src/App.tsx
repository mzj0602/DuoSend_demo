import { TransferPanel } from './components/TransferPanel'

function App() {
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Title */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-2">DuoSend</h1>
          <p className="text-gray-500 text-sm">Sepolia · Devnet</p>
        </div>

        <TransferPanel />

        <p className="text-center text-xs text-gray-600 mt-8">
          仅限测试网使用 · 请勿转入真实资产
        </p>
      </div>
    </div>
  )
}

export default App
