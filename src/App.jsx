import { useState } from 'react'
import './App.css'

const BUTTONS = [
  '7',
  '8',
  '9',
  '+',
  '4',
  '5',
  '6',
  '-',
  '1',
  '2',
  '3',
  '*',
  'C',
  '0',
  '=',
  '/',
]

function evaluateExpression(expression) {
  const tokens = expression.match(/\d+(?:\.\d+)?|[+\-*/]/g)

  if (!tokens || tokens.join('') !== expression) {
    throw new Error('Invalid expression')
  }

  let position = 0

  function parsePrimary() {
    const token = tokens[position]

    if (token === '+') {
      position += 1
      return parsePrimary()
    }

    if (token === '-') {
      position += 1
      return -parsePrimary()
    }

    if (token === undefined || !/^\d+(?:\.\d+)?$/.test(token)) {
      throw new Error('Expected a number')
    }

    position += 1
    return Number(token)
  }

  function parseTerm() {
    let value = parsePrimary()

    while (tokens[position] === '*' || tokens[position] === '/') {
      const operator = tokens[position]
      position += 1
      const right = parsePrimary()
      value = operator === '*' ? value * right : value / right
    }

    return value
  }

  function parseExpression() {
    let value = parseTerm()

    while (tokens[position] === '+' || tokens[position] === '-') {
      const operator = tokens[position]
      position += 1
      const right = parseTerm()
      value = operator === '+' ? value + right : value - right
    }

    return value
  }

  const result = parseExpression()
  if (position !== tokens.length) {
    throw new Error('Unexpected token')
  }

  return result
}

function App() {
  const [expression, setExpression] = useState('')
  const [result, setResult] = useState('')

  function handleButtonClick(value) {
    if (value === 'C') {
      setExpression('')
      setResult('')
      return
    }

    if (value === '=') {
      try {
        setResult(String(evaluateExpression(expression)))
      } catch {
        setResult('Error')
      }
      return
    }

    setExpression((currentExpression) => currentExpression + value)
    setResult('')
  }

  return (
    <main className="calculator">
      <h1>React Calculator</h1>
      <input
        className="calculator-display"
        type="text"
        value={expression}
        aria-label="Calculator expression"
        readOnly
      />
      <div className="calculator-result" aria-live="polite">
        {result}
      </div>
      <section className="calculator-buttons" aria-label="Calculator buttons">
        {BUTTONS.map((value) => (
          <button
            type="button"
            key={value}
            className={value === 'C' ? 'clear-button' : ''}
            onClick={() => handleButtonClick(value)}
          >
            {value}
          </button>
        ))}
      </section>
    </main>
  )
}

export default App
