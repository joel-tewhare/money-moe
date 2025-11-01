import { Stock } from '../../models/models'
import StockQuantity from './StockQuantity'

interface StockProductsProps {
  totalSpent: number
  stock: Stock[]
}

function StockProducts({ totalSpent, stock }: StockProductsProps) {
  return (
    <>
      <div className="section-row">
        {stock.map((item: Stock) => (
          <div key={item.id}>
            <img
              className="stock-icon"
              src={`/images/${item.image}.png`}
              alt={''} //made empty to satisfy WAVE, image name shows next to image for user
            />
            <p>{item.productName}</p>
            <div className="button-row">
              <p>{`$${item.costPrice.toFixed(2)}`}</p>
              <StockQuantity
                totalSpent={totalSpent}
                id={item.id}
                price={item.costPrice}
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
