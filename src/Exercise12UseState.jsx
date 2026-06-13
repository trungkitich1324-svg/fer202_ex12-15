import { useState } from 'react'

export default function Exercise12UseState() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')

  return (
    <section className="exercise">
      <h2>Exercise 12: useState</h2>
      <p>Use <code>useState</code> to manage a counter and a text field.</p>
      <div className="exercise-row">
        <button type="button" onClick={() => setCount((value) => value - 1)}>-</button>
        <span className="value">{count}</span>
        <button type="button" onClick={() => setCount((value) => value + 1)}>+</button>
        <button type="button" onClick={() => setCount(0)}>Reset</button>
      </div>
      <div className="exercise-row">
        <label>
          Your name:
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Type your name"
          />
        </label>
      </div>
      <p>{name ? `Hello, ${name}!` : 'Enter your name above.'}</p>
    </section>
  )
}
