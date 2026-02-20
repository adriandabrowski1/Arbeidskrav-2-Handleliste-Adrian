import { useState } from "react"

export default function AddForm({ addItem, error }) {
  const [name, setName] = useState("")
  const [quantity, setQuantity] = useState("2")

  function handleSubmit(e) {
    e.preventDefault()

    addItem(name, quantity.trim() === "" ? "" : quantity)

    const q = Number(quantity)

    if (name.trim() && Number.isFinite(q) && q >= 1) {
      setName("")
      setQuantity("1")
    }
  }

  return (
    <section aria-label="Legg til vare">
      <form onSubmit={handleSubmit} noValidate>
        <label>
          Vare
          <input
            type="text"
            placeholder="Egg.."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label>
          Antall
          <input
            type="number"
            step="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </label>

        <button type="submit">Legg til vare</button>
      </form>

      {error ? <p role="alert">{error}</p> : null}
    </section>
  )
}
