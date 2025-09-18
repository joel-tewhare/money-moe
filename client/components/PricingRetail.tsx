import { useOutletContext } from 'react-router'

interface StockQuantityProps {
  id: number
  price: number
}

interface PricingRetailContext {
  retail: { [id: number]: number }
  setRetail: React.Dispatch<
    React.SetStateAction<{
      [id: number]: number
    }>
  >
}

function PricingRetail({ id, price }: StockQuantityProps) {
  const { retail, setRetail } = useOutletContext<PricingRetailContext>()
  const current = retail[id] || price
  //quantities state is an OBJECT by type. This variable gives a quantity NUMBER for each product, to use between the arrows in the return

  return (
    <div className="placeholder-button-row-2">
      <button
        onClick={() => {
          if (current > price) {
            setRetail((prev) => ({
              ...prev,
              [id]: current - 0.5,
            }))
          }
        }}
      >
        {'<'}
      </button>
      <div>{'$' + current.toFixed(2)}</div>
      <button
        onClick={() => {
          setRetail((prev) => ({
            ...prev,
            [id]: current + 0.5,
          }))
        }}
      >
        {'>'}
      </button>
    </div>
  )
}

export default PricingRetail
