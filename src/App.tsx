import { useState } from 'react'
import { useAnimations } from './hooks/useAnimations'
import './styles/App.css'

function App() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState('')
  const { triggerRandomAnimation } = useAnimations()

  const handleGreet = () => {
    const displayName = name.trim() || 'Friend'
    setGreeting(`Hello ${displayName}`)
    triggerRandomAnimation()
  }

  return (
    <div className="app">
      <main className="greeting-card">
        <h1 className="app-title">Greeting App</h1>
        <label htmlFor="name-input" className="input-label">
          Enter Your Name
        </label>
        <input
          id="name-input"
          type="text"
          className="name-input"
          placeholder="Type your name here"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleGreet()}
          aria-label="Name input"
        />
        <button
          type="button"
          className="greet-button"
          onClick={handleGreet}
          aria-label="Greet"
        >
          Greet
        </button>
        {greeting && (
          <p className="greeting-message" data-testid="greeting-message">
            {greeting}
          </p>
        )}
      </main>
    </div>
  )
}

export default App
