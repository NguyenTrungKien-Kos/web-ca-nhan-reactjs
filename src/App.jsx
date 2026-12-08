import { Sparkles } from 'lucide-react'

function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#270d54] px-4 text-[#f9f9f9]">
      <div className="flex items-center gap-3 rounded-xl border border-slate-300/30 bg-[#1b073d]/70 px-6 py-4 shadow-lg">
        <Sparkles className="h-6 w-6 text-[#cb41c6]" aria-hidden="true" />
        <h1 className="text-xl font-bold">
          Nguyen Trung Kien — React + Vite + Tailwind CSS
        </h1>
      </div>
    </main>
  )
}

export default App
