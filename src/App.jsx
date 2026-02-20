import { useState } from "react"
import AddForm from "./components/AddForm"
import ShoppingList from "./components/ShoppingList"
import "./App.css"


function App() {
  const [items, setItems] = useState([
    { id: 1, name: "Melk", quantity: 2, bought: false },
    { id: 2, name: "Egg", quantity: 1, bought: true }
  ])

  const [error, setError] = useState("")

  function addItem(nameInput, quantityInput) {
    const name = nameInput.trim()

    if (!name && (quantityInput === "" || quantityInput === null)) {
      setError("Du må fylle ut både vare og antall.")
      return
    }

    if (!name) {
      setError("Du må skrive inn navn på varen.")
      return
    }

    if (quantityInput === "" || quantityInput === null) {
      setError("Du må skrive inn antall.")
      return
    }

    const quantityNumber = Number(quantityInput)

    if (!Number.isFinite(quantityNumber) || quantityNumber < 1) {
      setError("Antall må være minst 1.")
      return
    }

    const newItem = {
      id: Date.now(),
      name: name,
      quantity: quantityNumber,
      bought: false
    }

    /* https://react.dev/learn/updating-arrays-in-state */
    setItems(prev => [newItem, ...prev])
    setError("")
  }

  function toggleBought(id) {
    setItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, bought: !item.bought }
          : item
      )
    )
  }

  function updateQuantity(id, newQuantity) {
    const quantityNumber = Number(newQuantity)

    if (!Number.isFinite(quantityNumber) || quantityNumber < 1) return

    setItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: quantityNumber }
          : item
      )
    )
  }

  return (
    <main>
      <h1>Handleliste</h1>

      <AddForm addItem={addItem} error={error} />

      <ShoppingList
        items={items}
        toggleBought={toggleBought}
        updateQuantity={updateQuantity}
      />
    </main>
  )
}

export default App
