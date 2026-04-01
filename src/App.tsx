import { useState } from 'react'
import './App.css'
import { wordsToNumberConverter } from './utils/converter'

function App() {
  const [input, setInput] = useState('')
  const [result, setResult] = useState<number | null>(null)
  const [isConverting, setIsConverting] = useState(false)

  const handleConvert = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    setIsConverting(true)
    // Simulate processing for smooth UX
    await new Promise(resolve => setTimeout(resolve, 300))
    
    try {
      const convertedNumber = wordsToNumberConverter(input)
      setResult(convertedNumber)
    } catch (error) {
      setResult(0)
    } finally {
      setIsConverting(false)
    }
  }

  return (
    <div className="app-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Convert Words to Number</h1>
          <p className="hero-subtitle">Transform written numbers into numerical values instantly</p>
        </div>

        <form onSubmit={handleConvert} className="converter-form">
          <div className="form-group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter words (e.g., 'twenty three million four hundred fifty six')"
              className="input-field"
              disabled={isConverting}
              autoComplete="off"
              aria-label="Enter words to convert"
            />
          </div>

          <button
            type="submit"
            className="convert-button"
            disabled={isConverting || !input.trim()}
            aria-busy={isConverting}
          >
            <span className="button-text">{isConverting ? 'Converting...' : 'Convert'}</span>
            <span className="button-icon" aria-hidden="true">→</span>
          </button>
        </form>

        {result !== null && (
          <div className="result-container">
            <div className="result-label">Result</div>
            <div className="result-value">{result.toLocaleString()}</div>
          </div>
        )}
      </section>
      
    </div>
  )
}

export default App
