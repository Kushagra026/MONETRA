import { Outlet } from 'react-router-dom'
import { Brand } from '../../components/brand/brand'

export function RootLayout() {
  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <header className="border-b border-white/[0.07]">
        <div className="mx-auto flex h-20 max-w-7xl items-center px-6 sm:px-10">
          <Brand />
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="mx-auto flex max-w-7xl items-center justify-between px-6 py-8 text-xs text-ivory/40 sm:px-10">
        <span>MONETRA</span>
        <span>Intelligence behind every number.</span>
      </footer>
    </div>
  )
}
