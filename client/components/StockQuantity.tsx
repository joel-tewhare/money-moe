import { useOutletContext } from 'react-router'

interface StockQuantityProps {
  totalSpent: number
  id: number
  price: number
}

interface StockProductsContext {
  quantities: { [id: number]: number }
  setQuantity: React.Dispatch<
    React.SetStateAction<{
      [id: number]: number
    }>
  >
}

function StockQuantity({ totalSpent, id, price }: StockQuantityProps) {
  const { quantities, setQuantity } = useOutletContext<StockProductsContext>()
  const current = quantities[id] || 0
  //quantities state is an OBJECT by type. This variable gives a quantity NUMBER for each product, to use between the arrows in the return

  return (
    <div className="placeholder-button-row-2">
      <button
        onClick={() => {
          if (current > 0) {
            setQuantity((prev) => ({
              ...prev,
              [id]: current - 1,
            }))
          }
        }}
      >
        {'<'}
      </button>
      <div>{current}</div>
      <button
        onClick={() => {
          const totalCheck = totalSpent + price * 1
          if (totalCheck <= 100) {
            setQuantity((prev) => ({
              ...prev,
              [id]: current + 1,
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

//logic flow for buttons = user clicks arrow > onClick triggers to set state > updated state is a copy of all current product quantities with an increase/decrease to a particular product quantity.

//new learning: totalCheck - variable created with props. It adds the current total budget spent plus 1 x the price of the current product. This can be used to precheck if this makes the new totalSpent <= the budget. ONLY if it does, then let the user increase the quantity + 1
