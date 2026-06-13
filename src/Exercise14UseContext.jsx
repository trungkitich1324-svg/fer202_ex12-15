import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext(null)

function ThemeSwitcher() {
  const themeContext = useContext(ThemeContext)

  if (!themeContext) {
    return null
  }

  return (
    <div className="exercise-row">
      <span>Current theme: {themeContext.theme}</span>
      <button type="button" onClick={themeContext.toggleTheme}>
        Switch theme
      </button>
    </div>
  )
}

export default function Exercise14UseContext() {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme((value) => (value === 'light' ? 'dark' : 'light'))
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <section className="exercise">
        <h2>Exercise 14: useContext</h2>
        <p>Use <code>useContext</code> to share theme state between components.</p>
        <div className={`theme-box theme-${theme}`}>
          <ThemeSwitcher />
          <p>This is the current theme context.</p>
        </div>
      </section>
    </ThemeContext.Provider>
  )
}
