import { useState, useEffect } from 'react'

export default function Exercise13UseEffect() {
  const [seconds, setSeconds] = useState(0)
  const [showMessage, setShowMessage] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((value) => value + 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (seconds > 0) {
      setShowMessage(true)
    }
  }, [seconds])

  return (
    <section className="exercise">
      <h2>Exercise 13: useEffect</h2>
      <p>Use <code>useEffect</code> to run side effects and update state over time.</p>
      <div className="exercise-row">
        <div className="value">Timer: {seconds} second{seconds === 1 ? '' : 's'}</div>
        <button type="button" onClick={() => setSeconds(0)}>
          Reset timer
        </button>
      </div>
      {showMessage ? <p>This message appears after the timer starts.</p> : <p>Waiting for the effect to run...</p>}
    </section>
  )
}
