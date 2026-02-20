export default function ShoppingItem({ item, toggleBought, updateQuantity }) {
  
    function handleQuantityChange(e) {
    const value = Number(e.target.value)

    
    if (!Number.isFinite(value) || value < 1) return

    updateQuantity(item.id, value)
  }

  return (
    <article>
      <label>
        <input
          type="checkbox"
          checked={item.bought}
          onChange={() => toggleBought(item.id)}
        />
        <span>
            {item.name}
        </span>
      </label>

      <input
        type="number"
        step="1"
        value={item.quantity}
        onChange={handleQuantityChange}
      />
    </article>
  )
}
