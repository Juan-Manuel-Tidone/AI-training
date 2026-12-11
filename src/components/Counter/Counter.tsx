import { useState } from 'react'
import './Counter.css'

export function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="counter">
      {/* La key cambia en cada clic, así React vuelve a montar el número y la animación se repite. */}
      <span key={count} className="counter__value" aria-live="polite">
        {count}
      </span>
      <button className="counter__button" onClick={() => setCount((c) => c + 1)}>
        Haz clic
      </button>
    </div>
  )
}
