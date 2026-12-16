import { useThemeEffect } from './hooks/useThemeEffect'

function App() {
  useThemeEffect()

  return (
    <main className="flex min-h-screen items-center justify-center bg-bg text-text">
      <p className="font-mono text-sm tracking-wide text-text-muted">
        Portfolio loading...
      </p>
    </main>
  )
}

export default App
