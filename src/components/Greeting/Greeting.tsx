import { useState } from 'react'
import './Greeting.css'

export function Greeting() {
  const [name, setName] = useState('')
  const trimmed = name.trim()

  return (
    <div className="greeting">
      <h1 className="greeting__title">
        Hola, <span className="greeting__name">{trimmed || 'mundo'}</span> 👋
      </h1>
      <p className="greeting__subtitle">Escribe tu nombre y te saludo al instante.</p>

      <label className="greeting__label" htmlFor="name-input">
        Tu nombre
      </label>
      <input
        id="name-input"
        className="greeting__input"
        type="text"
        placeholder="Por ejemplo, Juan"
        value={name}
        onChange={(e) => setName(e.target.value)}
        autoComplete="given-name"
      />
    </div>
  )
}
