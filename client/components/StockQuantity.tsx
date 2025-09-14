interface StockQuantityProps {
  id: number
  quantities: { [id: number]: number }
  setQuantity: React.Dispatch<
    React.SetStateAction<{
      [id: number]: number
    }>
  >
}

//Create function that updates state any time an event takes place ie mouse is clicked to increase or decrease quantity

function StockQuantity({ id, quantities, setQuantity }: StockQuantityProps) {
  setQuantity

  const current = quantities[id] || 0

  return (
    <div>
      <button
        onClick={() =>
          setQuantity((prev) => ({
            ...prev,
            [id]: current - 1,
          }))
        }
      >
        {'<'}
      </button>
      <div>{current}</div>
      <button
        onClick={() =>
          setQuantity((prev) => ({
            ...prev,
            [id]: current + 1,
          }))
        }
      >
        {'<'}
      </button>
    </div>
  )
}

export default StockQuantity
