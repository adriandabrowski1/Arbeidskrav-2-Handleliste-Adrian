import ShoppingItem from "./ShoppingItem"

export default function ShoppingList({ items, toggleBought, updateQuantity }) {
  return (
    <section aria-label="Handleliste">
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <ShoppingItem
              item={item}
              toggleBought={toggleBought}
              updateQuantity={updateQuantity}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
