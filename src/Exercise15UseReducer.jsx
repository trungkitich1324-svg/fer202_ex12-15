import { useReducer, useState } from 'react'

const initialState = {
  count: 0,
  history: [],
}

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return {
        count: state.count + action.amount,
        history: [...state.history, `+${action.amount}`],
      }
    case 'decrement':
      return {
        count: state.count - action.amount,
        history: [...state.history, `-${action.amount}`],
      }
    case 'reset':
      return {
        count: 0,
        history: [...state.history, 'reset'],
      }
    default:
      return state
  }
}

export default function Exercise15UseReducer() {
  const [step, setStep] = useState(1)
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <section className="exercise">
      <h2>Exercise 15: useReducer</h2>
      <p>Use <code>useReducer</code> to manage counter state and history.</p>
      <div className="exercise-row">
        <label>
          Step size:
          <input
            type="number"
            min="1"
            max="10"
            value={step}
            onChange={(event) => setStep(Number(event.target.value))}
          />
        </label>
      </div>
      <div className="exercise-row">
        <button type="button" onClick={() => dispatch({ type: 'decrement', amount: step })}>
          -{step}
        </button>
        <span className="value">{state.count}</span>
        <button type="button" onClick={() => dispatch({ type: 'increment', amount: step })}>
          +{step}
        </button>
        <button type="button" onClick={() => dispatch({ type: 'reset' })}>
          Reset
        </button>
      </div>
      <div className="history">
        <strong>History:</strong>
        {state.history.length === 0 ? (
          <span> No actions yet.</span>
        ) : (
          <span>{state.history.join(', ')}</span>
        )}
      </div>
    </section>
  )
}
