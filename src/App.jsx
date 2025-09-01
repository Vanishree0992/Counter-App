import Counter from './components/Counter'

export default function App() {
  return (
    <main className="app">
      <h1>Counter App</h1>
      <p className="tagline">Increase, decrease, and reset using React <code>useState</code>.</p>
      <Counter />
      <footer className="footer">
        <small>Built with Vite + React</small>
      </footer>
    </main>
  )
}
