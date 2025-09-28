import { useOutletContext } from 'react-router'

interface StockQuantityProps {
  totalSpent: number
  id: number
}

interface StockProductsContext {
  quantities: {
    [id: number]: {
      id: number
      productName: string
      costPrice: number
      quantity: number
      retailPrice: number
      image: string
    }
  }
  setQuantity: React.Dispatch<
    React.SetStateAction<{
      [id: number]: {
        id: number
        productName: string
        costPrice: number
        quantity: number
        retailPrice: number
        image: string
      }
    }>
  >
}

function StockQuantity({ totalSpent, id }: StockQuantityProps) {
  const { quantities, setQuantity } = useOutletContext<StockProductsContext>()
  const current = quantities[id]?.quantity ?? 0

  return (
    <div className="placeholder-button-row-2">
      <button
        onClick={() => {
          if (current > 0) {
            setQuantity((prev) => ({
              ...prev,
              [id]: { ...prev[id], quantity: current - 1 },
            }))
          }
        }}
      >
        {'<'}
      </button>
      <div>{current}</div>
      <button
        onClick={() => {
          const totalCheck = totalSpent + quantities[id].costPrice * 1
          if (totalCheck <= 100) {
            setQuantity((prev) => ({
              ...prev,
              [id]: { ...prev[id], quantity: current + 1 },
            }))
          }
        }}
      >
        {'>'}
      </button>
    </div>
  )
}

export default StockQuantity

//logic flow for buttons = user clicks arrow > onClick triggers to set state > ...prev keeps all other products unchanged > ...prev[id] keeps all other properties of this product unchanged while updating only 'quantity' with -1 or +1

//new learning: totalCheck - variable created with context parameters. It adds the current total budget spent plus 1 x the price of the current product. This can be used to precheck if this makes the new totalSpent <= the budget. ONLY if it does, then let the user increase the quantity + 1
