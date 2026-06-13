import Exercise12UseState from './Exercise12UseState'
import Exercise13UseEffect from './Exercise13UseEffect'
import Exercise14UseContext from './Exercise14UseContext'
import Exercise15UseReducer from './Exercise15UseReducer'
import './App.css'

function App() {
  return (
    <>
      <main className="app-shell">
        <header className="app-header">
          <h1>React Hooks Exercises</h1>
          <p>Complete exercises 12–15 directly in this project.</p>
        </header>

        <div className="exercise-grid">
          <Exercise12UseState />
          <Exercise13UseEffect />
          <Exercise14UseContext />
          <Exercise15UseReducer />
        </div>
      </main>
    </>
  )
}

export default App
