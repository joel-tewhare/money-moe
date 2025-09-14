interface StockQuantityProps {
  id: number
  quantities: { [id: number]: number }
  setQuantity: React.Dispatch<
    React.SetStateAction<{
      [id: number]: number
    }>
  >
}

function StockQuantity({ id, quantities, setQuantity }: StockQuantityProps) {
  setQuantity

  const current = quantities[id] || 0
  //quantities state is an OBJECT by type. This variable gives a quantity NUMBER for each product, to use between the arrows in the return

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

//logic flow for buttons = user clicks arrow > onClick triggers to set state > updated state is a copy of all current product quantities with an increase/decrease to a particular product quantity.
//need to problem solve going into negative numbers - maybe a check for > 0?
