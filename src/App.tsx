import { Counter } from './components/Counter/Counter'
import { Greeting } from './components/Greeting/Greeting'
import { ThemeToggle } from './components/ThemeToggle/ThemeToggle'
import { useTheme } from './hooks/useTheme'
import './App.css'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <main className="app">
      <ThemeToggle theme={theme} onToggle={toggleTheme} />

      <section className="card">
        <Greeting />
        <hr className="card__divider" />
        <Counter />
      </section>
    </main>
  )
}

export default App
