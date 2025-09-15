import { Stock } from '../../models/models'
import StockQuantity from './StockQuantity'

interface StockProductsProps {
  totalSpent: number
  stock: Stock[]
  quantities: { [id: number]: number }
  setQuantity: React.Dispatch<
    React.SetStateAction<{
      [id: number]: number
    }>
  >
}

function StockProducts({
  totalSpent,
  stock,
  quantities,
  setQuantity,
}: StockProductsProps) {
  return (
    <>
      <div className="placeholder-section-row">
        {stock.map((item: Stock) => (
          <div key={item.id}>
            <img
              className="placeholder-icon"
              src={`/images/${item.image}.png`}
              alt={item.image}
            />
            <p>{item.name}</p>
            <div className="placeholder-button-row">
              <p>{`$${item.price.toFixed(2)}`}</p>
              <StockQuantity
                totalSpent={totalSpent}
                id={item.id}
                price={item.price}
                quantities={quantities}
                setQuantity={setQuantity}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default StockProducts

//new learning: for useQuery props passed from parent, we create a prop type and pass the prop as a parameter. After that we can use all parts of the data being shared by the parent

//new learning: toFixed(2) helps format numbers with set numbers after the decimal. This stops 2.50 from showing as 2.5 to the user
