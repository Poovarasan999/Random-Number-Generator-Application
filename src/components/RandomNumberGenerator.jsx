import { useState } from 'react'

const MIN = 1
const MAX = 100

const RandomNumberGenerator = () => {
  const [number, setNumber] = useState(null)
  const [clickCount, setClickCount] = useState(0)

  const handleGenerate = () => {
    const next = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN
    setNumber(next)
    setClickCount((c) => c + 1)
  }

  const handleReset = () => {
    setNumber(null)
    setClickCount(0)
  }

  const isInitial = number === null && clickCount === 0

  return (
    <section className="rng-panel">
      <div className="rng-panel__stats">
        <div className="rng-stat">
          <span className="rng-stat__label">Minimum</span>
          <span className="rng-stat__value">{MIN}</span>
        </div>
        <div className="rng-stat">
          <span className="rng-stat__label">Maximum</span>
          <span className="rng-stat__value">{MAX}</span>
        </div>
        <div className="rng-stat">
          <span className="rng-stat__label">Clicks</span>
          <span className="rng-stat__value">{clickCount}</span>
        </div>
      </div>

      <div className="rng-panel__main">
        <p className="rng-panel__hint">Current number</p>
        <div className="rng-panel__display" aria-live="polite">
          {number === null ? (
            <span className="rng-panel__placeholder">
              No number generated yet
            </span>
          ) : (
            <span className="rng-panel__number">{number}</span>
          )}
        </div>

        <div className="rng-panel__actions">
          <button
            type="button"
            className="rng-panel__btn rng-panel__btn--secondary"
            onClick={handleReset}
            disabled={isInitial}
            aria-label="Reset to initial state"
          >
            Reset
          </button>
          <button
            type="button"
            className="rng-panel__btn rng-panel__btn--primary"
            onClick={handleGenerate}
          >
            Generate Random Number
          </button>
        </div>
      </div>
    </section>
  )
}

export default RandomNumberGenerator
